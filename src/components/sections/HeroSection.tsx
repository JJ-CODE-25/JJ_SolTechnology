import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  MonitorCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { HOME_CONTENT } from "@/data/home";
import { SITE_CONFIG } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/contact";

/**
 * Sección principal de bienvenida (Hero): presenta la propuesta de valor,
 * identidad visual, cobertura regional y accesos directos de conversión.
 */
export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hola John Jairo, visité el sitio web de JJ SolTechnology y me gustaría solicitar información."
  );

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-20 overflow-hidden bg-brand-navy py-16 text-white sm:py-24"
    >
      {/* Acentos visuales sutiles en azul eléctrico y cian */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-electric/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-brand-cyan/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan-light/30 bg-brand-navy-dark/70 px-3.5 py-1.5 text-xs font-semibold text-brand-cyan-light sm:text-sm">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{HOME_CONTENT.hero.badge}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.15]"
          >
            {HOME_CONTENT.hero.headline}
          </h1>

          <p className="mt-4 text-lg font-semibold text-brand-cyan-light sm:text-xl">
            {SITE_CONFIG.brand.name} · {SITE_CONFIG.brand.slogan}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {HOME_CONTENT.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/cotizar" variant="primary" size="lg">
              <span>{HOME_CONTENT.hero.primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              href={whatsappUrl}
              variant="outlineLight"
              size="lg"
              external
            >
              <MessageCircle className="h-4 w-4 text-brand-cyan-light" aria-hidden="true" />
              <span>{HOME_CONTENT.hero.secondaryCtaLabel}</span>
            </Button>

            <Link
              href="/#servicios"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-slate-200 transition-colors hover:text-brand-cyan-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-light"
            >
              <span>Ver servicios</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-brand-cyan-light/25 bg-brand-navy-dark/80 p-6 shadow-xl backdrop-blur-sm sm:p-8">
            <BrandLogo surface="dark" showText showSlogan size="lg" priority />

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-sm font-semibold text-white">
                {SITE_CONFIG.owner.name}
              </p>
              <p className="text-xs font-medium text-brand-cyan-light">
                {SITE_CONFIG.owner.title}
              </p>
            </div>

            <ul className="mt-5 space-y-3 text-sm text-slate-200">
              {HOME_CONTENT.hero.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan-light"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {SITE_CONFIG.coverage.modalities.map((modality) => (
                <span
                  key={modality}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-electric/35 bg-brand-electric/15 px-3 py-1 text-xs font-medium text-white"
                >
                  <MonitorCheck
                    className="h-3.5 w-3.5 text-brand-cyan-light"
                    aria-hidden="true"
                  />
                  <span>Atención {modality.toLowerCase()}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
