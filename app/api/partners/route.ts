import { NextResponse } from "next/server";
import { z } from "zod";
import sql from "@/lib/db";
import nodemailer from "nodemailer";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  type: z.enum(["referral", "agency"]),
  description: z.string().min(10),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { name, email, company, type, description } = parsed.data;

  await sql`
    CREATE TABLE IF NOT EXISTS partners (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      company TEXT,
      type TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      ref_code TEXT UNIQUE,
      commission_rate NUMERIC DEFAULT 0.15,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;

  const id = `PTR-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  await sql`
    INSERT INTO partners (id, name, email, company, type, description)
    VALUES (${id}, ${name}, ${email}, ${company ?? null}, ${type}, ${description})
  `;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  // Notify developer
  await transporter.sendMail({
    from: `"Portfolio Partners" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO ?? process.env.EMAIL_USER!,
    subject: `New partner application — ${type} — ${name} (${id})`,
    text: `New partner application.\n\nID: ${id}\nName: ${name}\nEmail: ${email}\nCompany: ${company ?? "—"}\nType: ${type}\n\n${description}`,
  }).catch(console.error);

  // Confirm to applicant
  await transporter.sendMail({
    from: `"Dan Hika" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Partner application received — Dan Hika`,
    text: `Hi ${name},\n\nThanks for applying to partner with me. I'll review your application and get back to you within 2 business days. Once approved, I'll send you your unique referral link and dashboard access.\n\nReference: ${id}\n\nDan`,
  }).catch(console.error);

  return NextResponse.json({ id });
}
