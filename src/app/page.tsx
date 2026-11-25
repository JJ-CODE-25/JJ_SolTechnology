import { AboutSection } from "@/components/sections/AboutSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />

      {/* Anclas reservadas para la Etapa 4: Soluciones y capacidades + Contacto */}
      <section id="soluciones" className="scroll-mt-20 bg-surface py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Próxima etapa"
            title="Soluciones y capacidades"
            description="En la Etapa 4 incorporaremos aquí los ejemplos demostrativos de sistemas, automatizaciones y soluciones tecnológicas."
          />
        </div>
      </section>

      <section
        id="contacto"
        className="scroll-mt-20 border-t border-slate-200/80 bg-white py-14"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Próxima etapa"
            title="Contacto directo"
            description="En la Etapa 4 completaremos aquí las tarjetas de contacto directo (WhatsApp, correo e Instagram) junto con la ruta /cotizar."
          />
        </div>
      </section>
    </>
  );
}
