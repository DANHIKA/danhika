import { NextResponse } from "next/server";
import { z } from "zod";
import sql from "@/lib/db";
import { getTier } from "@/lib/services";
import { getUsdToMwk } from "@/lib/exchange-rate";
import { generateContract } from "@/lib/contract-template";
import nodemailer from "nodemailer";

const TIER_IDS = [
  "starter", "business", "custom",
  "powerapp-simple", "powerapp-advanced",
  "flow-simple", "flow-advanced", "consult",
] as const;

const schema = z.object({
  tierId: z.enum(TIER_IDS),
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  description: z.string().min(20),
  agreedToContract: z.literal(true),
  refCode: z.string().optional(),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", issues: parsed.error.issues }, { status: 400 });
  }

  const { tierId, name, email, company, description, refCode } = parsed.data;
  const tier = getTier(tierId);
  if (!tier) return NextResponse.json({ error: "Unknown tier" }, { status: 400 });

  const mwkRate = await getUsdToMwk();
  const orderId = `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  const agreedAt = new Date().toISOString();
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";

  // Validate ref code if provided
  let validRefCode: string | null = null;
  if (refCode) {
    const partner = await sql`
      SELECT ref_code FROM partners WHERE ref_code = ${refCode} AND status = 'approved'
    `.catch(() => []);
    if ((partner as unknown[]).length > 0) validRefCode = refCode;
  }

  const depositUsd = tier.fullPaymentOnly ? tier.priceUsd : tier.depositUsd;
  const commissionUsd = validRefCode ? Math.round(depositUsd * 0.15 * 100) / 100 : 0;

  const contract = generateContract({
    clientName: name,
    clientEmail: email,
    tierName: tier.name,
    priceUsd: tier.priceUsd,
    depositUsd,
    mwkRate,
    projectDescription: description,
    deliveryWeeks: tier.deliveryWeeks,
    orderId,
    agreedAt,
  });

  await sql`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      tier_id TEXT NOT NULL,
      client_name TEXT NOT NULL,
      client_email TEXT NOT NULL,
      client_company TEXT,
      project_description TEXT NOT NULL,
      price_usd INTEGER NOT NULL,
      deposit_usd INTEGER NOT NULL,
      mwk_rate NUMERIC NOT NULL,
      contract_text TEXT NOT NULL,
      agreed_at TIMESTAMPTZ NOT NULL,
      agreed_ip TEXT,
      status TEXT NOT NULL DEFAULT 'pending_payment',
      payment_ref TEXT,
      ref_code TEXT,
      commission_usd NUMERIC DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;

  await sql`
    INSERT INTO orders (id, tier_id, client_name, client_email, client_company, project_description,
      price_usd, deposit_usd, mwk_rate, contract_text, agreed_at, agreed_ip, ref_code, commission_usd)
    VALUES (${orderId}, ${tierId}, ${name}, ${email}, ${company ?? null}, ${description},
      ${tier.priceUsd}, ${depositUsd}, ${mwkRate}, ${contract}, ${agreedAt}, ${ip},
      ${validRefCode}, ${commissionUsd})
  `;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  await transporter.sendMail({
    from: `"Dan Hika" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Your contract & order summary — ${tier.name} (${orderId})`,
    text: `Hi ${name},\n\nThank you for choosing to work with me.\n\nOrder: ${orderId}\nService: ${tier.name}\nDeposit due: $${depositUsd} USD\n\n---\n\n${contract}`,
    html: `
      <p>Hi ${name},</p>
      <p>Thank you for choosing to work with me. Your contract and order summary are below.</p>
      <table style="border-collapse:collapse;margin:16px 0">
        <tr><td style="padding:4px 12px 4px 0;color:#888">Order</td><td><strong>${orderId}</strong></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#888">Service</td><td>${tier.name}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#888">Total</td><td>$${tier.priceUsd} USD</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#888">Deposit due</td><td><strong>$${depositUsd} USD</strong></td></tr>
      </table>
      <pre style="background:#f4f4f4;padding:16px;border-radius:8px;font-size:13px;white-space:pre-wrap">${contract}</pre>
    `,
  }).catch(console.error);

  await transporter.sendMail({
    from: `"Portfolio Orders" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO ?? process.env.EMAIL_USER!,
    subject: `New order: ${tier.name} from ${name} (${orderId})`,
    text: `New order.\n\nOrder: ${orderId}\nClient: ${name} <${email}>\nCompany: ${company ?? "—"}\nService: ${tier.name} ($${tier.priceUsd})\nDeposit: $${depositUsd}${validRefCode ? `\nRef code: ${validRefCode} — commission: $${commissionUsd}` : ""}\n\nDescription:\n${description}`,
  }).catch(console.error);

  const depositMwk = Math.round(depositUsd * mwkRate);
  const paychanquUrl = buildPayChanguUrl({
    orderId,
    amount: depositMwk,
    email,
    name,
    description: `${tier.name} — ${tier.fullPaymentOnly ? "full payment" : "50% deposit"}`,
  });

  return NextResponse.json({ orderId, paychanquUrl });
}

function buildPayChanguUrl({
  orderId, amount, email, name, description,
}: {
  orderId: string; amount: number; email: string; name: string; description: string;
}) {
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const params = new URLSearchParams({
    public_key: process.env.PAYCHAGU_PUBLIC_KEY ?? "",
    tx_ref: orderId,
    amount: String(amount),
    currency: "MWK",
    email,
    first_name: name.split(" ")[0] ?? name,
    last_name: name.split(" ").slice(1).join(" ") || "-",
    title: "Service Payment",
    description,
    return_url: `${base}/services/success?order=${orderId}`,
    cancel_url: `${base}/services`,
  });
  return `https://in.paychagu.com/pay?${params.toString()}`;
}
