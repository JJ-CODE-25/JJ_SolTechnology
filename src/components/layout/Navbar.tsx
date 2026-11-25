"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";

/**
 * Barra de navegación principal responsive con soporte híbrido entre
 * secciones de portada (/#...) y rutas independientes (/cotizar).
 */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isQuotePage = pathname === "/cotizar";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido principal
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          aria-label={`${SITE_CONFIG.brand.name} — Ir al inicio`}
          onClick={() => setIsOpen(false)}
          className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-electric"
        >
          <BrandLogo surface="light" showText priority size="md" />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {SITE_CONFIG.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-brand-navy/5 hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-electric"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex">
            <Button
              href="/cotizar"
              variant={isQuotePage ? "secondary" : "primary"}
              size="sm"
              className="whitespace-nowrap"
              aria-current={isQuotePage ? "page" : undefined}
            >
              <span>Solicitar cotización</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-brand-navy transition-colors hover:border-brand-electric hover:text-brand-electric focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-electric lg:hidden"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-md lg:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {SITE_CONFIG.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-brand-navy transition-colors hover:bg-brand-navy/5 hover:text-brand-electric"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-3 border-t border-slate-100 pt-3 md:hidden">
              <Button
                href="/cotizar"
                variant="primary"
                size="md"
                className="w-full whitespace-nowrap"
                onClick={() => setIsOpen(false)}
              >
                <span>Solicitar cotización</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
