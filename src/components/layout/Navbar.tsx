"use client";

import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";

/**
 * Barra de navegación principal responsive con estética oscura translúcida
 * y soporte híbrido entre secciones de portada (/#...) y rutas (/cotizar).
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

  function handleSectionLinkClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    setIsOpen(false);

    if (pathname !== "/" || !href.startsWith("/#")) {
      return;
    }

    const targetId = href.slice(2);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";

    if (targetId === "inicio") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior });
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      return;
    }

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      event.preventDefault();
      targetElement.scrollIntoView({ behavior, block: "start" });
      window.history.replaceState(null, "", href);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-canvas/85 text-white backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-brand-electric focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido principal
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          aria-label={`${SITE_CONFIG.brand.name} — Ir al inicio`}
          onClick={(event) => handleSectionLinkClick(event, "/#inicio")}
          className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-light"
        >
          <BrandLogo surface="dark" showText priority size="md" />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {SITE_CONFIG.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(event) => handleSectionLinkClick(event, item.href)}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-brand-cyan-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-light"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex">
            <Button
              href="/cotizar"
              variant={isQuotePage ? "outlineLight" : "primary"}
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-brand-cyan-light hover:text-brand-cyan-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-light lg:hidden"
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
          className="border-t border-white/10 bg-canvas-alt/95 px-4 pt-3 pb-5 shadow-xl backdrop-blur-md lg:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {SITE_CONFIG.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(event) => handleSectionLinkClick(event, item.href)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-brand-cyan-light"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-3 border-t border-white/10 pt-3 md:hidden">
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
