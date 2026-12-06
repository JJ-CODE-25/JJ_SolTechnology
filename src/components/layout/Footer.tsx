import Link from "next/link";
import { Mail } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { SITE_CONFIG } from "@/data/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";

/**
 * Pie de página minimalista y compacto con identidad de marca,
 * accesos directos a canales de contacto y derechos reservados centrados.
 */
export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hola John Jairo, me gustaría recibir información sobre los servicios de JJ SolTechnology."
  );
  const mailtoUrl = buildMailtoUrl(
    "Consulta de servicios - JJ SolTechnology"
  );

  return (
    <footer className="relative border-t border-white/10 bg-canvas text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan-light/60 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 pt-8 pb-24 sm:px-6 md:py-8">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <Link
            href="/"
            className="inline-flex rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-light"
          >
            <BrandLogo surface="dark" showText showSlogan size="md" />
          </Link>

          <div
            aria-label="Canales de contacto"
            className="flex items-center gap-3"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp: ${SITE_CONFIG.contact.whatsappDisplay}`}
              title={`WhatsApp: ${SITE_CONFIG.contact.whatsappDisplay}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-cyan-light/50 hover:bg-white/10 hover:text-brand-cyan-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-light"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>

            <a
              href={mailtoUrl}
              aria-label={`Correo: ${SITE_CONFIG.contact.email}`}
              title={`Correo: ${SITE_CONFIG.contact.email}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-cyan-light/50 hover:bg-white/10 hover:text-brand-cyan-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-light"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram: ${SITE_CONFIG.contact.instagramHandle}`}
              title={`Instagram: ${SITE_CONFIG.contact.instagramHandle}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-cyan-light/50 hover:bg-white/10 hover:text-brand-cyan-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-light"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-white/10 pt-5 text-center text-xs text-slate-300">
          <p>
            © 2026 {SITE_CONFIG.brand.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
