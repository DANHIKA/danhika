import { notFound } from "next/navigation";
import sql from "@/lib/db";
import { TIERS } from "@/lib/services";
import CopyButton from "./copy-button";

export const dynamic = "force-dynamic";

async function getPartnerData(refCode: string) {
  const partners = await sql`
    SELECT id, name, email, type, commission_rate, status, created_at
    FROM partners WHERE ref_code = ${refCode}
  `.catch(() => []) as Array<{
    id: string; name: string; email: string; type: string;
    commission_rate: number; status: string; created_at: string;
  }>;

  const partner = partners[0];
  if (!partner || partner.status !== "approved") return null;

  const orders = await sql`
    SELECT o.id, o.tier_id, o.client_name, o.deposit_usd, o.price_usd,
           o.status, o.created_at
    FROM orders o WHERE o.ref_code = ${refCode}
    ORDER BY o.created_at DESC
  `.catch(() => []) as Array<{
    id: string; tier_id: string; client_name: string;
    deposit_usd: number; price_usd: number; status: string; created_at: string;
  }>;

  const payouts = await sql`
    SELECT id, order_id, payment_type, commission_usd, status, paid_at, created_at
    FROM partner_payouts WHERE partner_id = ${partner.id}
    ORDER BY created_at DESC
  `.catch(() => []) as Array<{
    id: string; order_id: string; payment_type: string;
    commission_usd: number; status: string; paid_at: string | null; created_at: string;
  }>;

  return { partner, orders, payouts };
}

export default async function PartnerDashboard({
  params,
}: {
  params: Promise<{ refCode: string }>;
}) {
  const { refCode } = await params;
  const data = await getPartnerData(refCode);
  if (!data) notFound();

  const { partner, orders, payouts } = data;
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "";
  const referralLink = `${base}/services?ref=${refCode}`;

  const totalEarned = payouts
    .filter((p) => p.status === "paid")
    .reduce((s, p) => s + Number(p.commission_usd), 0);
  const totalPending = payouts
    .filter((p) => p.status === "pending")
    .reduce((s, p) => s + Number(p.commission_usd), 0);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-20 lg:px-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.26em] text-muted-foreground">
          Partner dashboard
        </p>
        <h1 className="mt-2 text-4xl font-normal tracking-tight leading-snug text-primary">
          Hey, {partner.name.split(" ")[0]}
        </h1>
        <p className="mt-2 text-muted-foreground text-sm">
          {Math.round(partner.commission_rate * 100)}% commission ·{" "}
          {partner.type === "agency" ? "White-label partner" : "Referral partner"}
        </p>
      </div>

      {/* Referral link */}
      <div className="mt-8 rounded-2xl border border-border bg-card p-6">
        <p className="text-sm font-medium">Your referral link</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Share this link. When someone clicks it and places an order, it&apos;s automatically tracked to you.
        </p>
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
          <span className="flex-1 truncate font-mono text-xs">{referralLink}</span>
          <CopyButton text={referralLink} />
        </div>
      </div>

      {/* Earnings summary */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {[
          { label: "Total referrals", value: orders.length },
          { label: "Pending earnings", value: `$${totalPending.toFixed(2)}` },
          { label: "Total paid out", value: `$${totalEarned.toFixed(2)}` },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
            <p className="text-xs text-muted-foreground uppercase tracking-widest">{s.label}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Orders */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold">Referred orders</h2>
        {orders.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">No orders yet. Start sharing your link!</p>
        ) : (
          <div className="mt-4 overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3 hidden sm:table-cell">Service</th>
                  <th className="px-4 py-3 hidden md:table-cell">Client</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orders.map((o) => {
                  const tier = TIERS.find((t) => t.id === o.tier_id);
                  return (
                    <tr key={o.id}>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{o.id.slice(0, 16)}…</td>
                      <td className="px-4 py-3 hidden sm:table-cell">{tier?.name ?? o.tier_id}</td>
                      <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">{o.client_name}</td>
                      <td className="px-4 py-3">
                        {/* ds-allow-hardcode: green/blue/amber are semantic status colors with no token equivalent */}
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          o.status === "completed" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : // ds-allow-hardcode: semantic status color
                          o.status === "deposit_paid" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" : // ds-allow-hardcode: semantic status color
                          "bg-muted text-muted-foreground"
                        }`}>
                          {o.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">${o.price_usd}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Payouts */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold">Payouts</h2>
        {payouts.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">No payouts yet.</p>
        ) : (
          <div className="mt-4 overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3">Payout ID</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {payouts.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{p.id}</td>
                    <td className="px-4 py-3 capitalize">{p.payment_type}</td>
                    <td className="px-4 py-3">
                      {/* ds-allow-hardcode: green/amber are semantic status colors */}
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        p.status === "paid"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" // ds-allow-hardcode: semantic status color
                          : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" // ds-allow-hardcode: semantic status color
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold">${Number(p.commission_usd).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="mt-10 text-xs text-muted-foreground">
        Commissions are paid within 7 days of each payment clearing, via mobile money or bank transfer.
        Your link tracks orders for {30} days after a client clicks it.
      </p>
    </main>
  );
}
