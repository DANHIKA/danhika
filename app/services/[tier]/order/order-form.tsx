"use client";

import { useState, useRef } from "react";
import { SlideConfirm } from "@/components/ui/slide-confirm";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { ServiceTier } from "@/lib/services";
import { formatMwk } from "@/lib/exchange-rate";
import { generateContract } from "@/lib/contract-template";
import { Loader2, ChevronDown, ChevronUp } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { getRefCookie } from "@/lib/referral";

const schema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email required"),
  company: z.string().optional(),
  description: z.string().min(20, "Please describe your project (at least 20 characters)"),
  agreedToContract: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the contract to proceed" }),
  }),
});

type FormValues = z.infer<typeof schema>;

export default function OrderForm({ tier, rate }: { tier: ServiceTier; rate: number }) {
  const [contractOpen, setContractOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const refCode = searchParams.get("ref") ?? getRefCookie() ?? undefined;

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const watchedName = watch("name") ?? "";
  const watchedEmail = watch("email") ?? "";
  const watchedDescription = watch("description") ?? "";

  const depositUsd = tier.fullPaymentOnly ? tier.priceUsd : tier.depositUsd;
  const depositMwk = Math.round(depositUsd * rate);

  const previewContract = generateContract({
    clientName: watchedName || "Your Name",
    clientEmail: watchedEmail || "your@email.com",
    tierName: tier.name,
    priceUsd: tier.priceUsd,
    depositUsd,
    mwkRate: rate,
    projectDescription: watchedDescription || "Your project description",
    deliveryWeeks: tier.deliveryWeeks,
    orderId: "ORD-XXXX",
    agreedAt: new Date().toLocaleString(),
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, tierId: tier.id, refCode }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      window.location.href = json.paychanquUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Package summary */}
      <div className="rounded-xl border border-border bg-background p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">{tier.name}</span>
          <span className="text-sm font-semibold">${tier.priceUsd} USD</span>
        </div>
        <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
          <span>{tier.fullPaymentOnly ? "Full payment" : "Deposit due today (50%)"}</span>
          <span>${depositUsd} USD &nbsp;·&nbsp; ≈ {formatMwk(depositMwk)}</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Rate locked at 1 USD = {rate.toLocaleString()} MWK
        </p>
        {refCode && (
          <p className="mt-1 text-xs text-primary font-medium">Referral code applied: {refCode}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium">Full name *</label>
          <input
            {...register("name")}
            placeholder="Jane Doe"
            className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium">Email address *</label>
          <input
            {...register("email")}
            type="email"
            placeholder="jane@example.com"
            className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium">
          Company / organisation <span className="text-muted-foreground font-normal">(optional)</span>
        </label>
        <input
          {...register("company")}
          placeholder="Acme Ltd"
          className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium">Project description *</label>
        <textarea
          {...register("description")}
          rows={4}
          placeholder="Tell me what you need: your goals, what pages or features you have in mind, any existing branding, and anything else that's helpful."
          className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring resize-none"
        />
        {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
      </div>

      <div className="rounded-xl border border-border">
        <button
          type="button"
          onClick={() => setContractOpen((v) => !v)}
          className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium"
        >
          <span>Review contract</span>
          {contractOpen ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
        </button>
        {contractOpen && (
          <pre className="border-t border-border px-4 py-4 text-xs leading-relaxed text-muted-foreground whitespace-pre-wrap font-mono max-h-72 overflow-y-auto">
            {previewContract}
          </pre>
        )}
      </div>

      <div className="flex items-start gap-3">
        <input
          id="agree"
          type="checkbox"
          {...register("agreedToContract")}
          className="mt-0.5 h-4 w-4 rounded border-border accent-primary cursor-pointer"
        />
        <label htmlFor="agree" className="text-sm leading-snug cursor-pointer">
          I have read and agree to the contract above. I understand the payment terms
          {tier.fullPaymentOnly ? "." : " and that the 50% deposit is non-refundable once work begins."}
        </label>
      </div>
      {errors.agreedToContract && (
        <p className="text-xs text-destructive">{errors.agreedToContract.message}</p>
      )}

      {error && (
        <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>
      )}

      <SlideConfirm
        width={320}
        onConfirm={() => {
          if (!submitting) handleSubmit(onSubmit)();
        }}
        className="mx-auto"
      />

      <p className="text-center text-xs text-muted-foreground">
        You&apos;ll be redirected to PayChangu to complete the payment. A contract copy will be emailed to you automatically.
      </p>
    </form>
  );
}
