import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HOME_CONTENT } from "@/data/home";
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
            {HOME_CONTENT.hero.featuredText}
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
            <div className="animate-float-slow relative rounded-2xl border border-brand-cyan-light/30 bg-brand-navy-dark/85 p-6 shadow-[0_24px_50px_-15px_rgba(6,182,212,0.22)] backdrop-blur-md transition-colors duration-300 hover:border-brand-cyan-light/55 hover:[animation-play-state:paused] sm:p-8">
              <h2 className="text-lg font-semibold text-white">
                {HOME_CONTENT.hero.cardTitle}
              </h2>

              <ul className="mt-5 space-y-3 text-sm text-slate-200">
                {HOME_CONTENT.hero.services.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan-light"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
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
