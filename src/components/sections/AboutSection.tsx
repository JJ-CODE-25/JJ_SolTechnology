import { ArrowRight, Mail, MapPin, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { HOME_CONTENT } from "@/data/home";
import { SITE_CONFIG } from "@/data/site";
import { buildMailtoUrl } from "@/lib/contact";

/**
 * Sección Sobre mí: presenta al Ingeniero de Sistemas responsable de JJ SolTechnology,
 * su forma de trabajo y cobertura regional con transiciones suaves y profundidad visual.
 */
export function AboutSection() {
  const mailtoUrl = buildMailtoUrl(
    "Asesoría tecnológica - JJ SolTechnology"
  );

  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-heading"
      className="relative scroll-mt-20 overflow-hidden border-y border-slate-200/80 bg-white py-16 sm:py-24"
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

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <ScrollReveal>
            <SectionHeader
              headingId="sobre-mi-heading"
              eyebrow={HOME_CONTENT.about.eyebrow}
              title={HOME_CONTENT.about.title}
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
              {HOME_CONTENT.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 border-l-4 border-l-brand-electric bg-surface p-5 shadow-xs transition-all duration-300 hover:shadow-[0_12px_28px_-12px_rgba(16,43,80,0.16)] sm:p-6">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-white shadow-xs">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-base font-bold text-brand-navy">
                    {SITE_CONFIG.owner.name}
                  </p>
                  <p className="text-sm font-medium text-brand-electric-text">
                    {SITE_CONFIG.owner.title} · {SITE_CONFIG.brand.name}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2.5 border-t border-slate-200/80 pt-4 text-sm text-ink-muted">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-brand-navy">
                    Cobertura presencial:
                  </strong>{" "}
                  {SITE_CONFIG.coverage.cities.join(", ")}.{" "}
                  <strong className="font-semibold text-brand-navy">
                    Modalidad:
                  </strong>{" "}
                  {SITE_CONFIG.coverage.modalities.join(" y ")}.
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href="/cotizar?servicio=asesoria-y-consultoria-tecnologica"
                variant="secondary"
                size="md"
                className="group"
              >
                <span>Solicitar asesoría</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button
                href={mailtoUrl}
                variant="outline"
                size="md"
                className="group"
              >
                <Mail
                  className="h-4 w-4 text-brand-electric transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Enviar correo</span>
              </Button>
            </div>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-6">
          <ScrollReveal>
            <p className="text-xs font-semibold tracking-wider text-brand-electric-text uppercase">
              Principios de trabajo
            </p>
          </ScrollReveal>

          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {HOME_CONTENT.about.pillars.map((pillar, index) => (
              <ScrollReveal
                key={pillar.title}
                delayMs={index * 70}
                className="h-full"
              >
                <Card interactive className="group h-full">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-electric transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-electric group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(22,139,255,0.5)]">
                    <ServiceIcon icon={pillar.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-brand-navy">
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
