import { ArrowRight, Mail, MapPin, MessageCircle, MonitorCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { HOME_CONTENT } from "@/data/home";
import { SITE_CONFIG } from "@/data/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";

/**
 * Sección de contacto directo con accesos funcionales a WhatsApp,
 * correo electrónico, Instagram y resumen de cobertura regional.
 */
export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hola John Jairo, me gustaría ponerme en contacto con JJ SolTechnology."
  );
  const mailtoUrl = buildMailtoUrl("Contacto desde el sitio web - JJ SolTechnology");

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-slate-200/80 bg-white py-16 sm:py-24"
    >
      {/* Transición superior sutil y halo ambiental tenue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-electric/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-brand-cyan/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <SectionHeader
            headingId="contacto-heading"
            eyebrow={HOME_CONTENT.contactSection.eyebrow}
            title={HOME_CONTENT.contactSection.title}
            description={HOME_CONTENT.contactSection.description}
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <ScrollReveal delayMs={0} className="h-full">
            <Card interactive className="group flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-electric/10 text-brand-electric transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-electric group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(22,139,255,0.5)]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-navy">
                  WhatsApp directo
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Respuesta ágil para consultas rápidas, soporte remoto o agendar una visita.
                </p>
                <p className="mt-3 font-mono text-sm font-semibold text-brand-navy">
                  {SITE_CONFIG.contact.whatsappDisplay}
                </p>
              </div>

              <div className="mt-6">
                <Button
                  href={whatsappUrl}
                  variant="primary"
                  size="md"
                  className="group/btn w-full"
                  external
                >
                  <MessageCircle
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:scale-110"
                    aria-hidden="true"
                  />
                  <span>Escribir por WhatsApp</span>
                </Button>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal delayMs={75} className="h-full">
            <Card interactive className="group flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy/10 text-brand-navy transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-navy group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(16,43,80,0.45)]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-navy">
                  Correo electrónico
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Ideal para requerimientos detallados, documentos técnicos o cotizaciones formales.
                </p>
                <p className="mt-3 break-all font-mono text-sm font-semibold text-brand-navy">
                  {SITE_CONFIG.contact.email}
                </p>
              </div>

              <div className="mt-6">
                <Button
                  href={mailtoUrl}
                  variant="outline"
                  size="md"
                  className="group/btn w-full"
                >
                  <Mail
                    className="h-4 w-4 text-brand-electric transition-transform duration-200 group-hover/btn:scale-110"
                    aria-hidden="true"
                  />
                  <span>Enviar correo</span>
                </Button>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal delayMs={150} className="h-full">
            <Card interactive className="group flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-cyan/15 text-brand-electric transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-cyan group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(6,182,212,0.5)]">
                  <InstagramIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-navy">
                  Instagram
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Síguenos para conocer novedades, consejos prácticos de tecnología y contacto directo.
                </p>
                <p className="mt-3 font-mono text-sm font-semibold text-brand-navy">
                  {SITE_CONFIG.contact.instagramHandle}
                </p>
              </div>

              <div className="mt-6">
                <Button
                  href={SITE_CONFIG.contact.instagramUrl}
                  variant="outline"
                  size="md"
                  className="group/btn w-full"
                  external
                >
                  <InstagramIcon className="h-4 w-4 text-brand-electric transition-transform duration-200 group-hover/btn:scale-110" />
                  <span>Visitar Instagram</span>
                </Button>
              </div>
            </Card>
          </ScrollReveal>
        </div>

        <ScrollReveal delayMs={80}>
          <div className="relative mt-10 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border border-brand-cyan-light/20 bg-gradient-to-r from-brand-navy via-brand-navy to-brand-navy-dark p-6 text-white shadow-lg sm:p-8 lg:flex-row lg:items-center">
            <div
              aria-hidden="true"
              className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-brand-cyan/20 blur-3xl"
            />

            <div className="relative space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan-light/30 bg-white/5 px-3 py-1 text-xs font-semibold text-brand-cyan-light">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.coverage.cities.join(" · ")}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-electric/40 bg-brand-electric/15 px-3 py-1 text-xs font-semibold text-white">
                  <MonitorCheck className="h-3.5 w-3.5 text-brand-cyan-light" aria-hidden="true" />
                  <span>Presencial y remoto</span>
                </span>
              </div>

              <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                ¿Prefieres enviarnos los detalles de tu proyecto?
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-200">
                Usa nuestra ruta dedicada de cotización para seleccionar el servicio, la modalidad y describir tu necesidad paso a paso.
              </p>
            </div>

            <Button
              href="/cotizar"
              variant="primary"
              size="lg"
              className="group relative shrink-0"
            >
              <span>Ir a solicitar cotización</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
