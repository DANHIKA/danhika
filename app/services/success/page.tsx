import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <main className="mx-auto flex min-h-[80vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <CheckCircle className="h-8 w-8 text-primary" />
      </div>

      <h1 className="mt-6 text-3xl font-normal tracking-tight text-primary sm:text-4xl">
        Deposit received — we&apos;re good to go!
      </h1>

      {order && (
        <p className="mt-3 font-mono text-sm text-muted-foreground">
          Order reference: {order}
        </p>
      )}

      <p className="mt-5 max-w-md text-muted-foreground">
        I&apos;ve received your deposit and a copy of the contract has been sent
        to your email. I&apos;ll be in touch within 24 hours to align on the
        project kickoff.
      </p>

      <div className="mt-8 rounded-xl border border-border bg-card p-6 text-left w-full">
        <h2 className="font-semibold">What happens next</h2>
        <ol className="mt-4 space-y-3 text-sm text-muted-foreground list-none">
          {[
            "I'll review your project description and reach out within 24 hours.",
            "We'll align on the design direction, sitemap, and any open questions.",
            "Build begins — I'll share progress at key milestones.",
            "You review the final deliverable. Once approved, the remaining 50% is due.",
            "Full handover: code, assets, and deployment.",
          ].map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-foreground">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="rounded-xl border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
        >
          Back to portfolio
        </Link>
        <Link
          href="/contact"
          className="rounded-xl bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-80"
        >
          Message me directly
        </Link>
      </div>
    </main>
  );
}
