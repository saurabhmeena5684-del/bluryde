// Phone number helpers for consistent formatting and validation input.

export function normalizePhone(value: string): string {
  return value.replace(/[^\d+]/g, "").trim();
}

export function formatWhatsAppLink(number: string): string {
  const normalized = normalizePhone(number);
  return `https://wa.me/${normalized.replace(/^\+/, "")}`;
}
