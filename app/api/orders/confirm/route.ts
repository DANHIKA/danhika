import { NextResponse } from "next/server";
import sql from "@/lib/db";
import nodemailer from "nodemailer";
import crypto from "crypto";

function verifyWebhook(req: Request, rawBody: string): boolean {
  const secret = process.env.PAYCHAGU_SECRET_KEY;
  if (!secret) return true; // skip verification if not configured
  const sig = req.headers.get("verif-hash") ?? req.headers.get("x-paychagu-signature") ?? "";
  if (!sig) return false;
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  if (!verifyWebhook(req, rawBody)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const body = JSON.parse(rawBody);
  const { tx_ref, status } = body;

  if (!tx_ref || status !== "successful") {
    return NextResponse.json({ received: true });
  }

  // Mark order paid
  const rows = await sql`
    UPDATE orders SET status = 'deposit_paid', payment_ref = ${tx_ref}
    WHERE id = ${tx_ref} AND status = 'pending_payment'
    RETURNING id, tier_id, client_name, client_email, deposit_usd, ref_code
  `.catch(() => []) as Array<{
    id: string; tier_id: string; client_name: string;
    client_email: string; deposit_usd: number; ref_code: string | null;
  }>;

  const order = rows[0];
  if (!order) return NextResponse.json({ received: true });

  // If there's a valid ref code, create a payout record for the deposit commission
  if (order.ref_code) {
    const partnerRows = await sql`
      SELECT id, name, email, commission_rate FROM partners
      WHERE ref_code = ${order.ref_code} AND status = 'approved'
    `.catch(() => []) as Array<{
      id: string; name: string; email: string; commission_rate: number;
    }>;

    const partner = partnerRows[0];
    if (partner) {
      await sql`
        CREATE TABLE IF NOT EXISTS partner_payouts (
          id TEXT PRIMARY KEY,
          partner_id TEXT NOT NULL,
          partner_name TEXT NOT NULL,
          partner_email TEXT NOT NULL,
          order_id TEXT NOT NULL,
          payment_type TEXT NOT NULL,
          order_amount_usd NUMERIC NOT NULL,
          commission_rate NUMERIC NOT NULL,
          commission_usd NUMERIC NOT NULL,
          status TEXT NOT NULL DEFAULT 'pending',
          paid_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ DEFAULT NOW()
        )
      `;

      const commissionUsd = Math.round(order.deposit_usd * partner.commission_rate * 100) / 100;
      const payoutId = `PAY-${Date.now()}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`;

      await sql`
        INSERT INTO partner_payouts (id, partner_id, partner_name, partner_email, order_id,
          payment_type, order_amount_usd, commission_rate, commission_usd)
        VALUES (${payoutId}, ${partner.id}, ${partner.name}, ${partner.email}, ${order.id},
          'deposit', ${order.deposit_usd}, ${partner.commission_rate}, ${commissionUsd})
      `;

      // Email partner about their commission
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
      });

      await transporter.sendMail({
        from: `"Dan Hika" <${process.env.EMAIL_USER}>`,
        to: partner.email,
        subject: `You've earned $${commissionUsd} — referral commission (deposit)`,
        text: `Hi ${partner.name},\n\nGreat news — a client you referred has just paid their deposit!\n\nOrder: ${order.id}\nDeposit amount: $${order.deposit_usd} USD\nYour commission (${Math.round(partner.commission_rate * 100)}%): $${commissionUsd} USD\n\nI'll process this payment to you within 7 days. You'll also receive another commission when the client pays their final balance.\n\nThanks for the referral!\nDan`,
      }).catch(console.error);

      // Also notify developer
      await transporter.sendMail({
        from: `"Portfolio Orders" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO ?? process.env.EMAIL_USER!,
        subject: `Referral commission due: $${commissionUsd} to ${partner.name}`,
        text: `Deposit paid on order ${order.id}.\n\nPartner: ${partner.name} <${partner.email}>\nCommission due: $${commissionUsd} USD\nPayout ID: ${payoutId}`,
      }).catch(console.error);
    }
  }

  return NextResponse.json({ received: true });
}
