import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/contact";

export default function HomePage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hola John Jairo, me gustaría consultar sobre los servicios de JJ SolTechnology."
  );

  return (
    <>
      <section
        id="inicio"
        className="scroll-mt-20 bg-brand-navy py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan-light/30 bg-brand-navy-dark/70 px-3.5 py-1 text-xs font-semibold text-brand-cyan-light">
              Etapa 2 · Base de componentes, datos y layout listos
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              {SITE_CONFIG.brand.name}
            </h1>
            <p className="mt-3 text-xl font-medium text-brand-cyan-light">
              {SITE_CONFIG.brand.slogan}
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              {SITE_CONFIG.owner.name} · {SITE_CONFIG.owner.title}. Cobertura en{" "}
              {SITE_CONFIG.coverage.cities.join(", ")} con atención presencial y
              remota.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/cotizar" variant="primary" size="lg">
                <span>Solicitar cotización</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href={whatsappUrl} variant="outlineLight" size="lg" external>
                <span>Escribir por WhatsApp</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Vista previa Etapa 2"
            title="Servicios tipados listos para Etapa 3"
            description="Estos datos ya provienen de src/data/services.ts y utilizan nuestros componentes reutilizables Card, ServiceIcon y Button."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Card key={service.id} className="flex flex-col justify-between">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-electric/10 text-brand-electric">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-brand-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-medium text-brand-navy">
                  <CheckCircle2
                    className="h-4 w-4 text-brand-cyan"
                    aria-hidden="true"
                  />
                  <span>{service.modalities.join(" · ")}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
