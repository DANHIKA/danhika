"use client";

import { useEffect, useState } from "react";
import { CheckCircle, Clock, ExternalLink } from "lucide-react";

type Partner = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  type: string;
  status: string;
  ref_code: string | null;
  commission_rate: number;
  created_at: string;
};

export default function AdminPartnersPage() {
  const [secret, setSecret] = useState("");
  const [authed, setAuthed] = useState(false);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(false);
  const [approving, setApproving] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load(s: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/partners", {
        headers: { Authorization: `Bearer ${s}` },
      });
      if (res.status === 401) { setError("Wrong secret"); return; }
      const json = await res.json();
      setPartners(json.partners ?? []);
      setAuthed(true);
    } catch {
      setError("Failed to load");
    } finally {
      setLoading(false);
    }
  }

  async function approve(partnerId: string) {
    setApproving(partnerId);
    try {
      const res = await fetch("/api/admin/partners", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secret}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ partnerId }),
      });
      const json = await res.json();
      if (!res.ok) { alert(json.error); return; }
      alert(`Approved! Ref: ${json.refCode}\nDashboard: ${json.dashboardUrl}`);
      load(secret);
    } finally {
      setApproving(null);
    }
  }

  if (!authed) {
    return (
      <main className="mx-auto w-full max-w-sm px-4 py-32">
        <h1 className="text-2xl font-semibold">Admin</h1>
        <div className="mt-6 flex flex-col gap-3">
          <input
            type="password"
            placeholder="Admin secret"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load(secret)}
            className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button
            onClick={() => load(secret)}
            disabled={loading}
            className="rounded-lg bg-foreground px-4 py-2.5 text-sm font-semibold text-background hover:opacity-80 disabled:opacity-60"
          >
            {loading ? "Loading..." : "Sign in"}
          </button>
        </div>
      </main>
    );
  }

  const pending = partners.filter((p) => p.status === "pending");
  const approved = partners.filter((p) => p.status === "approved");

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-16 lg:px-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Partner applications</h1>
        <span className="text-sm text-muted-foreground">{pending.length} pending</span>
      </div>

      {pending.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Clock className="h-4 w-4" /> Pending
          </h2>
          <div className="space-y-3">
            {pending.map((p) => (
              <div key={p.id} className="rounded-xl border border-border bg-card p-5 flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium">{p.name}</span>
                    <span className="text-xs rounded-full border border-border px-2 py-0.5 capitalize">{p.type}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">{p.email}{p.company ? ` · ${p.company}` : ""}</p>
                  <p className="text-xs text-muted-foreground mt-1">{new Date(p.created_at).toLocaleDateString()}</p>
                </div>
                <button
                  onClick={() => approve(p.id)}
                  disabled={approving === p.id}
                  className="shrink-0 flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
                >
                  <CheckCircle className="h-4 w-4" />
                  {approving === p.id ? "Approving..." : "Approve"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {approved.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <CheckCircle className="h-4 w-4" /> Approved
          </h2>
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3 hidden sm:table-cell">Email</th>
                  <th className="px-4 py-3">Ref code</th>
                  <th className="px-4 py-3">Commission</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {approved.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-medium">{p.name}</td>
                    <td className="px-4 py-3 hidden sm:table-cell text-muted-foreground">{p.email}</td>
                    <td className="px-4 py-3 font-mono text-xs">{p.ref_code}</td>
                    <td className="px-4 py-3">{Math.round(p.commission_rate * 100)}%</td>
                    <td className="px-4 py-3">
                      <a
                        href={`/partners/dashboard/${p.ref_code}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Dashboard
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {partners.length === 0 && (
        <p className="mt-16 text-center text-muted-foreground">No partner applications yet.</p>
      )}
    </main>
  );
}
