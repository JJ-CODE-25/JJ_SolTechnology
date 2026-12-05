import { ArrowRight, Mail, MapPin, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { HOME_CONTENT } from "@/data/home";
import { SITE_CONFIG } from "@/data/site";
import { buildMailtoUrl } from "@/lib/contact";

/**
 * Sección Sobre mí: presenta al Ingeniero de Sistemas responsable de JJ SolTechnology,
 * su forma de trabajo y cobertura regional, sin exageraciones ni datos ficticios.
 */
export function AboutSection() {
  const mailtoUrl = buildMailtoUrl(
    "Asesoría tecnológica - JJ SolTechnology"
  );

  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-heading"
      className="scroll-mt-20 border-y border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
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

          <div className="mt-8 rounded-2xl border border-slate-200 bg-surface p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-white">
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
            >
              <span>Solicitar asesoría</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href={mailtoUrl} variant="outline" size="md">
              <Mail className="h-4 w-4 text-brand-electric" aria-hidden="true" />
              <span>Enviar correo</span>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-wider text-brand-electric-text uppercase">
            Principios de trabajo
          </p>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {HOME_CONTENT.about.pillars.map((pillar) => (
              <Card key={pillar.title} className="h-full">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy">
                  <ServiceIcon icon={pillar.icon} className="h-5 w-5 text-brand-electric" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-navy">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
