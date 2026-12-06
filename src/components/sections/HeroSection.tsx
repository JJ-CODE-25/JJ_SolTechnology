import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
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
 * identidad visual, elementos flotantes con profundidad y accesos directos.
 */
export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hola John Jairo, visité el sitio web de JJ SolTechnology y me gustaría solicitar información."
  );

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-canvas via-brand-navy to-brand-navy-dark py-16 text-white sm:py-24"
    >
      {/* Cuadrícula tecnológica y halos luminosos de profundidad */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-brand-electric/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-brand-cyan/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan-light/30 bg-brand-navy-dark/80 px-3.5 py-1.5 text-xs font-semibold text-brand-cyan-light shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)] backdrop-blur-sm sm:text-sm">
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
            <Button
              href="/cotizar"
              variant="primary"
              size="lg"
              className="group"
            >
              <span>{HOME_CONTENT.hero.primaryCtaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>

            <Button
              href={whatsappUrl}
              variant="outlineLight"
              size="lg"
              className="group"
              external
            >
              <MessageCircle
                className="h-4 w-4 text-brand-cyan-light transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>{HOME_CONTENT.hero.secondaryCtaLabel}</span>
            </Button>

            <Link
              href="/#servicios"
              className="group inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-slate-200 transition-colors hover:text-brand-cyan-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-light"
            >
              <span>Ver servicios</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          {/* Halo luminoso detrás de la vitrina principal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-brand-electric/25 via-brand-cyan/15 to-transparent blur-2xl"
          />

          <div className="relative sm:px-3 sm:py-4">
            {/* Insignia flotante superior derecha en pantallas >= sm */}
            <div
              aria-hidden="true"
              className="animate-float-delayed pointer-events-none absolute -top-2 right-0 z-10 hidden items-center gap-2 rounded-xl border border-brand-cyan-light/35 bg-panel/95 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_-8px_rgba(6,182,212,0.45)] backdrop-blur-md sm:inline-flex"
            >
              <Layers className="h-3.5 w-3.5 text-brand-cyan-light" />
              <span>6 áreas de servicio</span>
            </div>

            <div className="animate-float-slow relative rounded-2xl border border-brand-cyan-light/30 bg-brand-navy-dark/85 p-6 shadow-[0_24px_50px_-15px_rgba(6,182,212,0.22)] backdrop-blur-md transition-colors duration-300 hover:border-brand-cyan-light/55 hover:[animation-play-state:paused] sm:p-8">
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

            {/* Insignia flotante inferior izquierda en pantallas >= sm */}
            <div
              aria-hidden="true"
              className="animate-float-slow pointer-events-none absolute -bottom-2 left-0 z-10 hidden items-center gap-2 rounded-xl border border-brand-electric/40 bg-panel-elevated/95 px-3.5 py-2 text-xs font-semibold text-brand-cyan-light shadow-[0_10px_24px_-8px_rgba(22,139,255,0.45)] backdrop-blur-md sm:inline-flex"
            >
              <MonitorCheck className="h-3.5 w-3.5" />
              <span>Ingeniería presencial y remota</span>
            </div>
          </div>
        </div>
      </div>

      {/* Transición inferior luminosa hacia la sección de Servicios */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-cyan-light/50 to-transparent"
      />
    </section>
  );
}
