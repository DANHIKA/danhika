import { NextResponse } from "next/server";
import { z } from "zod";
import sql from "@/lib/db";
import nodemailer from "nodemailer";

// Called manually (or via a second PayChangu payment) when client pays the final balance.
const schema = z.object({
  orderId: z.string(),
  paymentRef: z.string().optional(),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const { orderId, paymentRef } = parsed.data;

  const rows = await sql`
    UPDATE orders SET status = 'completed', payment_ref = COALESCE(${paymentRef ?? null}, payment_ref)
    WHERE id = ${orderId} AND status = 'deposit_paid'
    RETURNING id, tier_id, client_name, client_email, price_usd, deposit_usd, ref_code
  `.catch(() => []) as Array<{
    id: string; tier_id: string; client_name: string;
    client_email: string; price_usd: number; deposit_usd: number; ref_code: string | null;
  }>;

  const order = rows[0];
  if (!order) return NextResponse.json({ error: "Order not found or not in deposit_paid state" }, { status: 404 });

  const finalAmount = order.price_usd - order.deposit_usd;

  if (order.ref_code) {
    const partnerRows = await sql`
      SELECT id, name, email, commission_rate FROM partners
      WHERE ref_code = ${order.ref_code} AND status = 'approved'
    `.catch(() => []) as Array<{
      id: string; name: string; email: string; commission_rate: number;
    }>;

    const partner = partnerRows[0];
    if (partner) {
      const commissionUsd = Math.round(finalAmount * partner.commission_rate * 100) / 100;
      const payoutId = `PAY-${Date.now()}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`;

      await sql`
        INSERT INTO partner_payouts (id, partner_id, partner_name, partner_email, order_id,
          payment_type, order_amount_usd, commission_rate, commission_usd)
        VALUES (${payoutId}, ${partner.id}, ${partner.name}, ${partner.email}, ${order.id},
          'final', ${finalAmount}, ${partner.commission_rate}, ${commissionUsd})
      `;

      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
      });

      await transporter.sendMail({
        from: `"Dan Hika" <${process.env.EMAIL_USER}>`,
        to: partner.email,
        subject: `You've earned $${commissionUsd} — referral commission (final payment)`,
        text: `Hi ${partner.name},\n\nYour referred client has paid their final balance — here's your cut!\n\nOrder: ${order.id}\nFinal payment: $${finalAmount} USD\nYour commission (${Math.round(partner.commission_rate * 100)}%): $${commissionUsd} USD\n\nI'll process this within 7 days.\n\nThanks again for the referral!\nDan`,
      }).catch(console.error);

      await transporter.sendMail({
        from: `"Portfolio Orders" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO ?? process.env.EMAIL_USER!,
        subject: `Final commission due: $${commissionUsd} to ${partner.name}`,
        text: `Final payment received on order ${order.id}.\n\nPartner: ${partner.name} <${partner.email}>\nCommission due: $${commissionUsd} USD\nPayout ID: ${payoutId}`,
      }).catch(console.error);
    }
  }

  return NextResponse.json({ success: true, orderId });
}
