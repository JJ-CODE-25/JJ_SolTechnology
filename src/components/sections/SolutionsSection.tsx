import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HOME_CONTENT } from "@/data/home";
import { SOLUTION_CASES } from "@/data/solutions";

/**
 * Presenta situaciones cotidianas y opciones de consulta relacionadas.
 */
export function SolutionsSection() {
  return (
    <section
      id="soluciones"
      aria-labelledby="soluciones-heading"
      className="relative scroll-mt-[68px] overflow-hidden bg-surface pt-8 pb-16 sm:pt-12 sm:pb-24"
    >
      {/* Transición superior sutil y halo ambiental tenue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-brand-electric/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <SectionHeader
            headingId="soluciones-heading"
            title={HOME_CONTENT.solutionsSection.title}
            description={HOME_CONTENT.solutionsSection.description}
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SOLUTION_CASES.map((solution, index) => (
            <ScrollReveal
              key={solution.id}
              delayMs={(index % 2) * 75}
              className="h-full"
            >
              <Card
                interactive
                className="group relative flex h-full flex-col overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-cyan to-brand-electric opacity-55 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  <div className="grid grid-cols-[100px_minmax(0,1fr)] gap-x-3 gap-y-3 lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-x-4 lg:gap-y-0">
                    <div className="relative row-span-1 h-[84px] w-[100px] overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs lg:row-span-2 lg:h-[135px] lg:w-[170px]">
                      <Image
                        src={solution.imageSrc}
                        alt={solution.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 208px, 128px"
                        quality={90}
                        className="object-cover object-center"
                      />
                    </div>

                    <h3 className="min-w-0 text-lg leading-snug font-bold tracking-tight text-brand-navy sm:text-xl">
                      {solution.title}
                    </h3>

                    <p className="col-span-2 text-sm leading-relaxed text-ink-muted lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:mt-3">
                      {solution.description}
                    </p>
                  </div>
                </div>

                <div className="mt-auto border-t border-slate-100 pt-4">
                  <Link
                    href={`/cotizar?servicio=${solution.serviceSlug}`}
                    className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-brand-electric-text transition-colors hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-electric"
                  >
                    <span>Consultar sobre esta solución</span>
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
      </div>
    </section>
  );
}
