export type WhatsappTarget = "web" | "desktop";

const DEFAULT_COUNTRY_CODE = "505"; // Nicaragua

/**
 * Convierte un teléfono tal como se escribe en el sistema ("8888-1234", "+505 8888 1234", "00505...") al formato
 * internacional sin símbolos que pide WhatsApp. Un número local de 8 dígitos recibe el prefijo de Nicaragua.
 * Devuelve null si no parece un número usable.
 */
export function normalizeWhatsappPhone(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let digits = raw.replace(/\D/g, "");
  if (raw.trim().startsWith("00")) digits = digits.replace(/^00/, "");
  if (digits.length === 8) digits = `${DEFAULT_COUNTRY_CODE}${digits}`;
  return digits.length >= 10 && digits.length <= 15 ? digits : null;
}

/** WhatsApp Web abre en el navegador; el esquema whatsapp:// abre la aplicación de escritorio si está instalada. */
export function buildWhatsappUrl(phone: string, message: string, target: WhatsappTarget): string {
  const text = message.trim() ? `&text=${encodeURIComponent(message.trim())}` : "";
  return target === "web"
    ? `https://web.whatsapp.com/send?phone=${phone}${text}`
    : `whatsapp://send?phone=${phone}${text}`;
}

export function openWhatsapp(phone: string, message: string, target: WhatsappTarget) {
  const url = buildWhatsappUrl(phone, message, target);
  if (target === "web") window.open(url, "_blank", "noopener,noreferrer");
  else window.location.href = url;
}
