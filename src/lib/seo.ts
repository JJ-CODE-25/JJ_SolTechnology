const DEFAULT_SITE_URL = "https://jjsoltechnology.com";

/**
 * Devuelve la URL base pública del sitio sin barra final.
 * Configura NEXT_PUBLIC_SITE_URL en producción para apuntar al dominio definitivo.
 */
export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!envUrl) {
    return DEFAULT_SITE_URL;
  }
  return envUrl.replace(/\/+$/, "");
}
