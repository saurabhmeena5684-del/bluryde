// WhatsApp-specific constants and URL helpers for BluRyde.

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello BluRyde, I would like to book a premium taxi ride." as const;

export function buildWhatsAppLink(number: string, message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  const normalized = number.replace(/[^\d+]/g, "").trim();
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${normalized.replace(/^\+/, "")}?text=${encodedMessage}`;
}
