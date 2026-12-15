import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HOME_CONTENT } from "@/data/home";
import { SITE_CONFIG } from "@/data/site";
import { buildMailtoUrl } from "@/lib/contact";

const PILLAR_IMAGES: Record<string, string> = {
  "Transparencia y confianza": "/images/valores/transparencia.svg",
  "Compromiso con cada cliente": "/images/valores/compromiso.svg",
  "Soluciones prácticas y eficientes": "/images/valores/solucion.svg",
};

/**
 * Presentación del fundador, sus principios de trabajo y su fotografía.
 */
export function AboutSection() {
  const mailtoUrl = buildMailtoUrl(
    "Contacto desde Sobre mí - JJ SolTechnology"
  );

  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-heading"
      className="relative scroll-mt-[68px] overflow-hidden border-y border-slate-200/80 bg-white pt-8 pb-12 sm:pt-12 sm:pb-24"
    >
      {/* Transición superior sutil y halo ambiental tenue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-electric/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-brand-cyan/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <SectionHeader
            headingId="sobre-mi-heading"
            title={HOME_CONTENT.about.title}
          />
        </ScrollReveal>

        <div className="mt-4 flex items-center gap-4">
          <ScrollReveal delayMs={80} className="shrink-0">
            <Image
              src="/images/jj.webp"
              alt="John Jairo Garzón Betancourt, fundador de JJ SolTechnology"
              width={1143}
              height={1376}
              sizes="(max-width: 767px) 88px, (max-width: 1023px) 13vw, 160px"
              className="h-[88px] w-[88px] shrink-0 rounded-full border border-[#DCE8F5] object-cover shadow-[0_2px_8px_rgba(16,43,80,0.08)] md:h-[clamp(88px,13vw,160px)] md:w-[clamp(88px,13vw,160px)]"
            />
          </ScrollReveal>
          <div className="min-w-0">
            <p className="text-base font-bold text-brand-navy">
              {SITE_CONFIG.owner.name}
            </p>
            <p className="mt-1 text-sm font-medium text-brand-electric-text">
              {SITE_CONFIG.owner.title} · Fundador de {SITE_CONFIG.brand.name}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-3 text-base leading-relaxed text-ink-muted">
          {HOME_CONTENT.about.paragraphs.slice(1).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <blockquote className="mt-4 rounded-xl border border-slate-200 border-l-4 border-l-brand-electric bg-surface px-4 py-3 shadow-xs sm:px-5 sm:py-4">
          <p className="text-base leading-relaxed font-semibold text-brand-navy">
            {HOME_CONTENT.about.highlight}
          </p>
        </blockquote>

        <div className="mt-8 sm:mt-10">
          
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {HOME_CONTENT.about.pillars.map((pillar, index) => (
              <ScrollReveal
                key={pillar.title}
                delayMs={index * 70}
                className="h-full"
              >
                <Card interactive className="group h-full !p-4 sm:!p-5">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-lg bg-brand-navy/5 text-brand-electric transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-electric group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(22,139,255,0.5)]">
                    <Image
                      src={PILLAR_IMAGES[pillar.title]}
                      alt=""
                      width={64}
                      height={64}
                      className="h-16 w-16 object-contain"
                    />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-brand-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
