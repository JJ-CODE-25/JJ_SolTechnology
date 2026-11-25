import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Solicitar cotización",
  description:
    "Solicita una cotización de servicios tecnológicos con JJ SolTechnology en Pereira, Dosquebradas, Santa Rosa de Cabal o de forma remota.",
};

export default function CotizarPage() {
  return (
    <main className="flex-1 bg-surface text-ink">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
        <div className="rounded-2xl border border-slate-200 bg-surface-card p-8 shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-navy/10 px-3 py-1 text-xs font-semibold text-brand-navy">
            <FileText className="h-4 w-4 text-brand-electric" aria-hidden="true" />
            <span>Ruta independiente /cotizar</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-brand-navy">
            Solicitud de cotización
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Esqueleto inicial de la ruta <code>/cotizar</code> listo dentro del
            App Router. En la Etapa 4 integraremos aquí el formulario accesible
            de solicitud conectado con WhatsApp y correo electrónico.
          </p>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-navy/20 bg-white px-4 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-electric hover:text-brand-electric focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-electric"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Volver al inicio</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
