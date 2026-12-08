import { NextResponse } from "next/server";
import { z } from "zod";
import sql from "@/lib/db";
import nodemailer from "nodemailer";

function auth(req: Request): boolean {
  const header = req.headers.get("authorization") ?? "";
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return false;
  return header === `Bearer ${secret}`;
}

// GET /api/admin/partners — list all partners
export async function GET(req: Request) {
  if (!auth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rows = await sql`
    SELECT id, name, email, company, type, status, ref_code, commission_rate, created_at
    FROM partners ORDER BY created_at DESC
  `.catch(() => []);

  return NextResponse.json({ partners: rows });
}

const approveSchema = z.object({
  partnerId: z.string(),
  commissionRate: z.number().min(0.01).max(0.5).optional(),
});

// POST /api/admin/partners — approve a partner
export async function POST(req: Request) {
  if (!auth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = approveSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const { partnerId, commissionRate = 0.15 } = parsed.data;

  // Generate a unique ref code: 8 chars alphanumeric
  const refCode = Math.random().toString(36).slice(2, 6).toUpperCase() +
    Math.random().toString(36).slice(2, 6).toUpperCase();

  const rows = await sql`
    UPDATE partners
    SET status = 'approved', ref_code = ${refCode}, commission_rate = ${commissionRate}
    WHERE id = ${partnerId} AND status = 'pending'
    RETURNING id, name, email, type
  `.catch(() => []) as Array<{ id: string; name: string; email: string; type: string }>;

  const partner = rows[0];
  if (!partner) {
    return NextResponse.json({ error: "Partner not found or already approved" }, { status: 404 });
  }

  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const dashboardUrl = `${base}/partners/dashboard/${refCode}`;
  const referralUrl = `${base}/services?ref=${refCode}`;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  await transporter.sendMail({
    from: `"Dan Hika" <${process.env.EMAIL_USER}>`,
    to: partner.email,
    subject: "You're approved — here's your referral link",
    html: `
      <p>Hi ${partner.name},</p>
      <p>Great news — your partner application has been approved!</p>
      <p>Here are your details:</p>
      <table style="border-collapse:collapse;margin:16px 0">
        <tr><td style="padding:4px 16px 4px 0;color:#888">Commission rate</td><td><strong>${Math.round(commissionRate * 100)}%</strong> on every payment</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#888">Your referral link</td><td><a href="${referralUrl}">${referralUrl}</a></td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#888">Your dashboard</td><td><a href="${dashboardUrl}">${dashboardUrl}</a></td></tr>
      </table>
      <p>Share your referral link with potential clients. When they order through it, your commission is tracked automatically and paid within 7 days of each payment clearing.</p>
      <p>Your dashboard shows all your referred orders, pending earnings, and payout history.</p>
      <p>Dan</p>
    `,
    text: `Hi ${partner.name},\n\nYour partner application has been approved!\n\nCommission rate: ${Math.round(commissionRate * 100)}%\nReferral link: ${referralUrl}\nDashboard: ${dashboardUrl}\n\nShare your referral link with potential clients. Commission is tracked automatically and paid within 7 days of each payment.\n\nDan`,
  }).catch(console.error);

  return NextResponse.json({ partnerId, refCode, dashboardUrl, referralUrl });
}
