import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { HOME_CONTENT } from "@/data/home";
import { SERVICES } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/contact";

/**
 * Catálogo interactivo de los seis servicios tecnológicos de JJ SolTechnology,
 * alimentado desde src/data/services.ts con aparición progresiva al hacer scroll.
 */
export function ServicesSection() {
  const orientationWhatsappUrl = buildWhatsAppUrl(
    "Hola John Jairo, me gustaría recibir orientación para elegir el servicio tecnológico adecuado."
  );

  return (
    <section
      id="servicios"
      aria-labelledby="servicios-heading"
      className="relative scroll-mt-20 overflow-hidden bg-surface py-16 sm:py-24"
    >
      {/* Profundidad ambiental muy sutil sobre superficie clara */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-brand-electric/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <SectionHeader
            headingId="servicios-heading"
            eyebrow={HOME_CONTENT.servicesSection.eyebrow}
            title={HOME_CONTENT.servicesSection.title}
            description={HOME_CONTENT.servicesSection.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ScrollReveal
              key={service.id}
              delayMs={(index % 3) * 75}
              className="h-full"
            >
              <Card
                interactive
                className="group relative flex h-full flex-col justify-between overflow-hidden"
              >
                {/* Barra superior luminosa en azul eléctrico y cian */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-electric to-brand-cyan opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-electric/10 text-brand-electric transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-electric group-hover:text-white group-hover:shadow-[0_8px_20px_-6px_rgba(22,139,255,0.55)]">
                      <ServiceIcon icon={service.icon} className="h-6 w-6" />
                    </div>

                    <div className="flex flex-wrap justify-end gap-1.5">
                      {service.modalities.map((modality) => (
                        <span
                          key={modality}
                          className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-brand-navy transition-colors duration-200 group-hover:bg-brand-electric/10"
                        >
                          {modality}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-tight text-brand-navy">
                    {service.title}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-brand-electric-text">
                    {service.idealFor}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-ink">
                    {service.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan transition-transform duration-200 group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    href={`/cotizar?servicio=${service.slug}`}
                    className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-brand-electric-text transition-colors hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-electric"
                  >
                    <span>Cotizar este servicio</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delayMs={80}>
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-brand-navy/10 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand-electric/35 hover:shadow-[0_14px_30px_-14px_rgba(16,43,80,0.16)] sm:flex-row sm:items-center sm:p-8">
            <p className="max-w-2xl text-sm leading-relaxed font-medium text-brand-navy sm:text-base">
              {HOME_CONTENT.servicesSection.ctaText}
            </p>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button
                href="/cotizar"
                variant="primary"
                size="md"
                className="group"
              >
                <span>{HOME_CONTENT.servicesSection.ctaButtonLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button
                href={orientationWhatsappUrl}
                variant="outline"
                size="md"
                className="group"
                external
              >
                <MessageCircle
                  className="h-4 w-4 text-brand-electric transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
