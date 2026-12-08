export async function getUsdToMwk(): Promise<number> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      next: { revalidate: 3600 },
    });
    const data = await res.json();
    return data?.rates?.MWK ?? 1730;
  } catch {
    return 1730; // fallback rate
  }
}

export function formatMwk(amount: number): string {
  return new Intl.NumberFormat("en-MW", {
    style: "currency",
    currency: "MWK",
    maximumFractionDigits: 0,
  }).format(amount);
}
