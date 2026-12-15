import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, FileText, MapPin, MessageCircle } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SITE_CONFIG } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/contact";

const quoteTitle = "Solicitar cotización";
const quoteDescription =
  "Solicita una cotización de soporte técnico, redes, software a medida, automatización, seguridad o consultoría con JJ SolTechnology en Pereira, Dosquebradas, Santa Rosa de Cabal o de forma remota.";

export const metadata: Metadata = {
  title: quoteTitle,
  description: quoteDescription,
  alternates: {
    canonical: "/cotizar",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/cotizar",
    siteName: SITE_CONFIG.brand.name,
    title: `${quoteTitle} | ${SITE_CONFIG.brand.name}`,
    description: quoteDescription,
    images: [
      {
        url: "/images/opengraph-image.webp",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.brand.name} — ${SITE_CONFIG.brand.slogan}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${quoteTitle} | ${SITE_CONFIG.brand.name}`,
    description: quoteDescription,
    images: ["/images/opengraph-image.webp"],
  },
};

function QuoteFormFallback() {
  return (
    <Card variant="accent" className="p-8">
      <p className="text-sm text-ink-muted">Cargando formulario de cotización...</p>
    </Card>
  );
}

export default function CotizarPage() {
  const quickWhatsappUrl = buildWhatsAppUrl(
    "Hola John Jairo, me gustaría solicitar una cotización rápida."
  );

  return (
    <section className="relative overflow-hidden bg-surface py-12 pb-24 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-electric/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-brand-cyan/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <Button href="/" variant="outline" size="sm" className="group">
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Volver al inicio</span>
          </Button>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <ScrollReveal>
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-brand-electric/10 px-3.5 py-1 text-xs font-semibold text-brand-navy uppercase">
                  <FileText className="h-4 w-4 text-brand-electric" aria-hidden="true" />
                  <span>Solicitud de cotización</span>
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
                  Cuéntanos qué necesita tu proyecto o equipo
                </h1>

                <p className="text-base leading-relaxed text-ink-muted">
                  Completa el formulario para organizar los detalles de tu requerimiento. Recibirás una respuesta clara sobre el alcance, tiempos estimados y opciones de solución.
                </p>

                <Card interactive className="space-y-4">
                  <h2 className="text-base font-bold text-brand-navy">
                    Atención directa con Ingeniería de Sistemas
                  </h2>

                  <ul className="space-y-2.5 text-sm text-ink-muted">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan"
                        aria-hidden="true"
                      />
                      <span>Sin formularios largos ni intermediarios.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan"
                        aria-hidden="true"
                      />
                      <span>Diagnóstico honesto ajustado a tu presupuesto.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-electric"
                        aria-hidden="true"
                      />
                      <span>
                        Presencial en {SITE_CONFIG.coverage.cities.join(", ")} y soporte remoto.
                      </span>
                    </li>
                  </ul>

                  <div className="border-t border-slate-100 pt-4">
                    <Button
                      href={quickWhatsappUrl}
                      variant="outline"
                      size="sm"
                      className="group w-full"
                      external
                    >
                      <MessageCircle
                        className="h-4 w-4 text-brand-electric transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span>¿Prefieres escribir directo? WhatsApp {SITE_CONFIG.contact.whatsappDisplay}</span>
                    </Button>
                  </div>
                </Card>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal delayMs={75}>
              <Suspense fallback={<QuoteFormFallback />}>
                <QuoteForm />
              </Suspense>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
