import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HOME_CONTENT } from "@/data/home";
import { SERVICES } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/contact";

/**
 * Catálogo interactivo de los cuatro servicios tecnológicos de JJ SolTechnology,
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
      className="relative scroll-mt-[68px] overflow-hidden bg-surface pt-8 pb-16 sm:pt-12 sm:pb-24"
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
            title={HOME_CONTENT.servicesSection.title}
            description={HOME_CONTENT.servicesSection.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, index) => (
            <ScrollReveal
              key={service.id}
              delayMs={(index % 2) * 75}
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
                  <div className="grid grid-cols-[100px_minmax(0,1fr)] gap-x-3 gap-y-3 lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-x-4 lg:gap-y-0">
                    <div className="relative row-span-1 h-[84px] w-[100px] overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs lg:row-span-2 lg:h-[135px] lg:w-[170px]">
                      <Image
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 208px, 128px"
                        quality={90}
                        className="object-cover object-center"
                      />
                    </div>

                    <h3 className="min-w-0 text-lg leading-snug font-bold tracking-tight text-brand-navy sm:text-xl">
                      {service.title}
                    </h3>

                    <p className="col-span-2 text-sm leading-relaxed text-ink-muted lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:mt-3">
                      {service.summary}
                    </p>
                  </div>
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
