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
      className="relative scroll-mt-[68px] overflow-hidden bg-gradient-to-b from-canvas via-brand-navy to-brand-navy-dark pt-8 pb-16 text-white sm:pt-12 sm:pb-24"
    >
      {/* Circuitos luminosos de fondo */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
      >
        <defs>
          <path id="hero-circuit-a" d="M0 132H240L290 82H470L520 32H660" />
          <path
            id="hero-circuit-b"
            d="M0 312H280L345 247H485L550 182H720L780 122H970"
          />
          <path
            id="hero-circuit-c"
            d="M0 540H190L265 465H435L505 395H690L750 335H930"
          />
          <path
            id="hero-circuit-d"
            d="M0 758H250L320 688H500L570 618H760"
          />
          <path
            id="hero-circuit-e"
            d="M530 0L470 60V145L395 220H300L250 270"
          />
          <path
            id="hero-circuit-f"
            d="M820 0V90L740 170H630L565 235"
          />
          <path
            id="hero-circuit-g"
            d="M1440 202H1220L1152 270H1020L950 340H850"
          />
          <path
            id="hero-circuit-h"
            d="M1440 438H1210L1132 516H980L910 516L840 586H690L620 656"
          />
          <path
            id="hero-circuit-i"
            d="M1440 682H1215L1140 757H1000L920 837H760"
          />
        </defs>

        <g
          fill="none"
          stroke="#168bff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.48"
          strokeWidth="1.5"
        >
          <use href="#hero-circuit-a" />
          <use href="#hero-circuit-b" />
          <use href="#hero-circuit-c" />
          <use href="#hero-circuit-d" />
          <use href="#hero-circuit-e" />
          <use href="#hero-circuit-f" />
          <use href="#hero-circuit-g" />
          <use href="#hero-circuit-h" />
          <use href="#hero-circuit-i" />
        </g>

        <g
          className="hero-circuit-flow"
          fill="none"
          stroke="#22d3ee"
          strokeLinecap="round"
          strokeWidth="3"
        >
          <use href="#hero-circuit-a" />
          <use href="#hero-circuit-b" />
          <use href="#hero-circuit-c" />
          <use href="#hero-circuit-d" />
          <use href="#hero-circuit-e" />
          <use href="#hero-circuit-f" />
          <use href="#hero-circuit-g" />
          <use href="#hero-circuit-h" />
          <use href="#hero-circuit-i" />
        </g>

        <g
          fill="#071226"
          stroke="#168bff"
          strokeWidth="1.75"
        >
          <circle cx="24" cy="132" r="6" />
          <circle cx="280" cy="312" r="6" />
          <circle cx="190" cy="540" r="6" />
          <circle cx="320" cy="688" r="6" />
          <circle cx="470" cy="145" r="6" />
          <circle cx="740" cy="170" r="6" />
          <circle cx="1152" cy="270" r="6" />
          <circle cx="1132" cy="516" r="6" />
          <circle cx="1140" cy="757" r="6" />
          <circle cx="850" cy="340" r="6" />
          <circle cx="690" cy="586" r="6" />
        </g>

        <g className="hero-circuit-nodes" fill="#22d3ee">
          <circle cx="24" cy="132" r="2.5" />
          <circle cx="280" cy="312" r="2.5" />
          <circle cx="190" cy="540" r="2.5" />
          <circle cx="320" cy="688" r="2.5" />
          <circle cx="470" cy="145" r="2.5" />
          <circle cx="740" cy="170" r="2.5" />
          <circle cx="1152" cy="270" r="2.5" />
          <circle cx="1132" cy="516" r="2.5" />
          <circle cx="1140" cy="757" r="2.5" />
          <circle cx="850" cy="340" r="2.5" />
          <circle cx="690" cy="586" r="2.5" />
        </g>
      </svg>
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
