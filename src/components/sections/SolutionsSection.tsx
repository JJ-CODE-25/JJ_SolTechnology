import Link from "next/link";
import { ArrowRight, Info, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { HOME_CONTENT } from "@/data/home";
import { SOLUTION_CONCEPTS } from "@/data/solutions";

/**
 * Sección «Soluciones que puedo desarrollar»: presenta conceptos demostrativos
 * basados en los 6 servicios sin atribuir proyectos ni clientes ficticios.
 */
export function SolutionsSection() {
  return (
    <section
      id="soluciones"
      aria-labelledby="soluciones-heading"
      className="scroll-mt-20 bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          headingId="soluciones-heading"
          eyebrow={HOME_CONTENT.solutionsSection.eyebrow}
          title={HOME_CONTENT.solutionsSection.title}
          description={HOME_CONTENT.solutionsSection.description}
        />

        <div
          role="note"
          className="mt-8 flex items-start gap-3 rounded-2xl border border-brand-cyan/30 bg-brand-navy/5 p-4 text-sm text-brand-navy sm:items-center sm:p-5"
        >
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-brand-electric sm:mt-0"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            {HOME_CONTENT.solutionsSection.transparencyNote}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTION_CONCEPTS.map((solution) => (
            <Card
              key={solution.id}
              className="flex h-full flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-electric">
                    <ServiceIcon icon={solution.icon} className="h-5 w-5" />
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-2.5 py-1 text-[11px] font-semibold text-brand-navy">
                    <Sparkles className="h-3 w-3 text-brand-cyan" aria-hidden="true" />
                    <span>{solution.badge}</span>
                  </span>
                </div>

                <p className="mt-4 text-xs font-semibold tracking-wide text-brand-electric-text uppercase">
                  {solution.serviceLabel}
                </p>

                <h3 className="mt-1.5 text-lg font-bold tracking-tight text-brand-navy">
                  {solution.title}
                </h3>

                <dl className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-brand-navy uppercase">
                      Problema o necesidad
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink-muted">
                      {solution.problem}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold text-brand-navy uppercase">
                      Qué se podría implementar
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink-muted">
                      {solution.implementation}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold text-brand-navy uppercase">
                      A quién podría beneficiar
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink-muted">
                      {solution.beneficiaries}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 space-y-4 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {solution.capabilities.map((capability) => (
                    <span
                      key={capability}
                      className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-brand-navy"
                    >
                      {capability}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/cotizar?servicio=${solution.serviceSlug}`}
                  className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-brand-electric-text transition-colors hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-electric"
                >
                  <span>Consultar sobre esta solución</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
