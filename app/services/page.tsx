import { getUsdToMwk, formatMwk } from "@/lib/exchange-rate";
import { getTiersByCategory } from "@/lib/services";
import Link from "next/link";
import { Check } from "lucide-react";
import { Suspense } from "react";
import RefCapture from "./ref-capture";

export const revalidate = 3600;

export default async function ServicesPage() {
  const rate = await getUsdToMwk();
  const softwareTiers = getTiersByCategory("software");
  const powerTiers = getTiersByCategory("powerplatform");

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-20 lg:px-8">
      <Suspense><RefCapture /></Suspense>
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.26em] text-muted-foreground">
          Let&apos;s build something
        </p>
        <h1 className="mt-3 text-4xl font-normal tracking-tight leading-snug text-primary sm:text-5xl md:text-6xl">
          Services & Pricing
        </h1>
        <p className="mt-4 text-muted-foreground">
          Transparent pricing, no surprises. All prices in USD — MWK equivalent
          shown at today&apos;s rate ({rate.toLocaleString()} MWK / USD).
        </p>
      </div>

      {/* Software Development */}
      <ServiceSection
        label="Software Development"
        description="Custom websites and web applications — from landing pages to full platforms."
        tiers={softwareTiers}
        rate={rate}
      />

      {/* Power Platform */}
      <ServiceSection
        label="Power Platform"
        description="Power Apps, Power Automate flows, and expert consulting for Microsoft 365 environments."
        tiers={powerTiers}
        rate={rate}
      />

      {/* Partner CTA */}
      <div className="mt-20 rounded-2xl border border-border bg-card p-8 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">For agencies & freelancers</p>
        <h2 className="mt-3 text-2xl font-normal tracking-tight text-primary">
          Bring me a client. Earn 15%.
        </h2>
        <p className="mt-3 max-w-xl mx-auto text-muted-foreground">
          Refer a client or bring me in as a white-label developer under your agency. You earn a 15% commission on the deposit — paid once it clears.
        </p>
        <Link
          href="/partners"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-80"
        >
          Apply to partner
        </Link>
      </div>

      <p className="mt-10 text-center text-xs text-muted-foreground">
        MWK amounts are indicative and locked at the exchange rate on the day you submit your order.
        The 50% deposit is required before work begins; the remaining 50% is due on delivery.
      </p>
    </main>
  );
}

function ServiceSection({
  label,
  description,
  tiers,
  rate,
}: {
  label: string;
  description: string;
  tiers: ReturnType<typeof getTiersByCategory>;
  rate: number;
}) {
  return (
    <div className="mt-16">
      <div className="mb-8">
        <h2 className="text-xl font-semibold tracking-tight">{label}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tiers.map((tier) => {
          const totalMwk = Math.round(tier.priceUsd * rate);
          const depositMwk = Math.round(tier.depositUsd * rate);
          return (
            <div
              key={tier.id}
              className="relative flex flex-col rounded-2xl border border-border bg-card p-6"
            >
              {tier.id === "business" && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most popular
                </span>
              )}
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  {tier.name}
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl font-semibold tracking-tight">
                    ${tier.priceUsd}
                  </span>
                  <span className="text-sm text-muted-foreground">USD</span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  ≈ {formatMwk(totalMwk)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tier.description}
                </p>
              </div>
              <ul className="mt-5 space-y-2 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-border pt-5">
                {tier.fullPaymentOnly ? (
                  <p className="text-xs text-muted-foreground">
                    Full payment: <strong className="text-foreground">${tier.priceUsd} USD</strong>{" "}
                    <span className="opacity-70">(≈ {formatMwk(totalMwk)})</span>
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    50% deposit to start:{" "}
                    <strong className="text-foreground">${tier.depositUsd} USD</strong>{" "}
                    <span className="opacity-70">(≈ {formatMwk(depositMwk)})</span>
                  </p>
                )}
                <Link
                  href={`/services/${tier.id}/order`}
                  className="mt-3 flex w-full items-center justify-center rounded-xl bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-80"
                >
                  Get started
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
