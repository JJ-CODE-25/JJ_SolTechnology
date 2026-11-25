import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";

export default function HomePage() {
  return (
    <main className="flex-1 bg-brand-navy text-white">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-navy-dark/70 px-4 py-1.5 text-sm font-medium text-brand-cyan-light">
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>Etapa 1 · Base técnica verificada</span>
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          JJ SolTechnology
        </h1>
        <p className="mt-3 text-xl font-medium text-brand-cyan-light">
          Tecnología que transforma.
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200">
          Entorno inicial configurado con Next.js (App Router), React, TypeScript
          estricto, Tailwind CSS y lucide-react. Cobertura en Pereira, Santa Rosa
          de Cabal y Dosquebradas con atención presencial y remota.
        </p>

        <ul className="mt-6 space-y-2 text-sm text-slate-200">
          <li className="flex items-center gap-2">
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-brand-cyan-light"
              aria-hidden="true"
            />
            <span>Tokens corporativos activos (#102B50, #168BFF y cian)</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-brand-cyan-light"
              aria-hidden="true"
            />
            <span>
              Carpeta <code>public/images/</code> lista para el logo PNG original
            </span>
          </li>
        </ul>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/cotizar"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-electric px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-electric-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-light"
          >
            <span>Verificar ruta /cotizar</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
