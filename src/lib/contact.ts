import { SITE_CONFIG } from "@/data/site";
import type { QuoteFormPayload } from "@/types";

/**
 * Construye un enlace funcional hacia WhatsApp con mensaje opcional codificado.
 */
export function buildWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappInternational}`;
  if (!message) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Construye un enlace mailto con asunto y cuerpo opcionales correctamente codificados.
 */
export function buildMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) {
    params.set("subject", subject);
  }
  if (body) {
    params.set("body", body);
  }
  const query = params.toString();
  return query
    ? `mailto:${SITE_CONFIG.contact.email}?${query}`
    : `mailto:${SITE_CONFIG.contact.email}`;
}

/**
 * Construye la URL de redacción directa en Gmail en el navegador,
 * precargando destinatario, asunto y cuerpo del mensaje.
 */
export function buildGmailComposeUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: SITE_CONFIG.contact.email,
  });
  if (subject) {
    params.set("su", subject);
  }
  if (body) {
    params.set("body", body);
  }
  return `https://mail.google.com/mail/?${params.toString()}`;
}

/**
 * Formatea los datos de una solicitud de cotización en un mensaje claro y legible.
 */
export function formatQuoteMessage(payload: QuoteFormPayload): string {
  return [
    "Hola John Jairo, me gustaría solicitar una cotización con JJ SolTechnology:",
    "",
    `- Nombre: ${payload.name}`,
    `- Servicio de interés: ${payload.serviceTitle}`,
    `- Modalidad preferida: ${payload.modality}`,
    `- Ciudad / Municipio: ${payload.city}`,
    `- Medio de contacto preferido: ${payload.contactMethod} (${payload.contactValue})`,
    `- Descripción de la necesidad: ${payload.details}`,
  ].join("\n");
}
