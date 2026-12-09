export const SITE_URL = "https://devint.cl";

/** Buzón público del sitio. Un solo lugar para header, pie, contacto y privacidad. */
export const CONTACT_EMAIL = "contacto@devint.cl";

/**
 * WhatsApp en dígitos internacionales, sin + ni espacios (ej. 56987654321).
 * El sitio no tenía un número publicado: se muestra el botón solo si
 * PUBLIC_WHATSAPP está definido, para no enlazar un teléfono de ejemplo.
 */
const configuredWhatsapp = String(import.meta.env.PUBLIC_WHATSAPP ?? "").replace(
  /\D/g,
  "",
);

export const WHATSAPP_E164 = configuredWhatsapp;

export const WHATSAPP_DISPLAY = WHATSAPP_E164
  ? WHATSAPP_E164.startsWith("56")
    ? `+${WHATSAPP_E164.slice(0, 2)} ${WHATSAPP_E164.slice(2, 3)} ${WHATSAPP_E164.slice(3, 7)} ${WHATSAPP_E164.slice(7)}`
    : `+${WHATSAPP_E164}`
  : "";

const SCHEDULE_MESSAGE =
  "Hola, quiero agendar 20 minutos para conversar un proyecto con Devint.";

export function whatsappHref(text = SCHEDULE_MESSAGE): string | null {
  if (!WHATSAPP_E164) return null;
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(text)}`;
}

/** Agenda por WhatsApp si hay número; si no, abre el mismo correo del sitio. */
export function scheduleHref(): string {
  return (
    whatsappHref() ??
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Agendar 20 minutos")}&body=${encodeURIComponent(SCHEDULE_MESSAGE)}`
  );
}

export function mailtoHref(subject?: string): string {
  if (!subject) return `mailto:${CONTACT_EMAIL}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
