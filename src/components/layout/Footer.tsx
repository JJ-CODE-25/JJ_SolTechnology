import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { InstagramIcon } from "@/components/ui/SocialIcons";

/**
 * Pie de página corporativo con enlaces rápidos, cobertura regional
 * y canales directos funcionales (WhatsApp, correo e Instagram).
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
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-light"
            >
              <BrandLogo surface="dark" showText showSlogan size="md" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.owner.name} · {SITE_CONFIG.owner.title}.{" "}
              {SITE_CONFIG.owner.bioSummary}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wider text-brand-cyan-light uppercase">
              Navegación
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-200 transition-colors hover:text-brand-cyan-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/cotizar"
                  className="font-semibold text-brand-cyan-light transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-light"
                >
                  Solicitar cotización
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wider text-brand-cyan-light uppercase">
              Cobertura y atención
            </h2>
            <div className="mt-4 space-y-3 text-sm text-slate-200">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan-light"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.coverage.cities.join(", ")}.</span>
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {SITE_CONFIG.coverage.modalities.map((modality) => (
                  <span
                    key={modality}
                    className="rounded-full border border-brand-cyan-light/30 bg-white/5 px-3 py-1 text-xs font-medium text-brand-cyan-light"
                  >
                    Atención {modality.toLowerCase()}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wider text-brand-cyan-light uppercase">
              Canales directos
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-brand-cyan-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-light"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-brand-cyan-light"
                    aria-hidden="true"
                  />
                  <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-brand-cyan-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-light"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-brand-cyan-light"
                    aria-hidden="true"
                  />
                  <span className="break-all">{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-brand-cyan-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-light"
                >
                  <InstagramIcon
                    className="h-4 w-4 shrink-0 text-brand-cyan-light"
                  />
                  <span>Instagram: {SITE_CONFIG.contact.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>
            © 2026 {SITE_CONFIG.brand.name} · {SITE_CONFIG.owner.name}
          </p>
          <p className="font-medium text-brand-cyan-light">
            {SITE_CONFIG.brand.slogan}
          </p>
        </div>
      </div>
    </footer>
  );
}
