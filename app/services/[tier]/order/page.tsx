import { getTier } from "@/lib/services";
import { getUsdToMwk, formatMwk } from "@/lib/exchange-rate";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import OrderForm from "./order-form";

export const revalidate = 3600;

export default async function OrderPage({
  params,
}: {
  params: Promise<{ tier: string }>;
}) {
  const { tier: tierId } = await params;
  const tier = getTier(tierId);
  if (!tier) notFound();

  const rate = await getUsdToMwk();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-20 lg:px-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.26em] text-muted-foreground">
          {tier.name} Package
        </p>
        <h1 className="mt-2 text-4xl font-normal tracking-tight leading-snug text-primary sm:text-5xl">
          Start your project
        </h1>
        <p className="mt-3 text-muted-foreground">
          Fill in the details below. You&apos;ll review and agree to a contract,
          then pay the{" "}
          <strong>
            ${tier.depositUsd} USD (≈ {formatMwk(Math.round(tier.depositUsd * rate))})
          </strong>{" "}
          deposit to kick things off.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-muted" />}>
          <OrderForm tier={tier} rate={rate} />
        </Suspense>
      </div>
    </main>
  );
}
