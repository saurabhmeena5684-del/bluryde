// Formatting helpers for dates, currency, and human-readable strings.

export function formatCurrency(value: number, currency = "INR"): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPhone(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}
