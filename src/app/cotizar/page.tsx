import type { Metadata } from "next";
import { ArrowLeft, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Solicitar cotización",
  description:
    "Solicita una cotización de servicios tecnológicos con JJ SolTechnology en Pereira, Dosquebradas, Santa Rosa de Cabal o de forma remota.",
};

export default function CotizarPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Card variant="accent" className="p-8 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-navy/10 px-3.5 py-1 text-xs font-semibold text-brand-navy">
            <FileText className="h-4 w-4 text-brand-electric" aria-hidden="true" />
            <span>Ruta independiente /cotizar</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Solicitud de cotización
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            El Navbar y el Footer ya envuelven esta ruta de forma consistente. En
            la Etapa 4 integraremos aquí el formulario completo conectado con
            WhatsApp y correo electrónico.
          </p>

          <div className="mt-8">
            <Button href="/" variant="outline" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Volver al inicio</span>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
