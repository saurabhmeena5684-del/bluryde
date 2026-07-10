// Date helpers for reusable formatting logic.

export function formatDate(date: Date | string, locale = "en-IN"): string {
  const value = typeof date === "string" ? new Date(date) : date;

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(value);
}
