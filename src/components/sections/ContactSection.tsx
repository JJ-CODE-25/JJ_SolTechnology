import Image from "next/image";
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
      className="relative scroll-mt-[68px] overflow-hidden border-t border-slate-200/80 bg-white pt-8 pb-16 sm:pt-12 sm:pb-24"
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
            title={HOME_CONTENT.contactSection.title}
            description={HOME_CONTENT.contactSection.description}
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <ScrollReveal delayMs={0} className="h-full">
            <Card interactive className="group flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-electric/10 text-brand-electric transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-electric group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(22,139,255,0.5)]">
                  <Image
                    src="/images/redes/whatsapp.svg"
                    alt="Logotipo de WhatsApp"
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-navy">
                  WhatsApp
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Para consultas, soporte técnico, coordinación de visitas o atención remota.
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
                  <Image
                    src="/images/redes/gmail.svg"
                    alt="Logotipo de Gmail"
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-navy">
                  Correo electrónico
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Para solicitudes detalladas, consultas técnicas y cotizaciones.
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
                  <Image
                    src="/images/redes/instagram.svg"
                    alt="Logotipo de Instagram"
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-navy">
                  Instagram
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Síguenos para conocer nuestros servicios, novedades y consejos prácticos de tecnología.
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

      </div>
    </section>
  );
}
