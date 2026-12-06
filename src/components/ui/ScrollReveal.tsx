"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Mejora progresiva de aparición al hacer scroll mediante IntersectionObserver.
 * Renderiza visible en SSR y sobre el pliegue inicial para no ocultar contenido
 * ni retrasar la carga; únicamente anima elementos por debajo de la vista actual.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    // No ocultar elementos ya visibles o cercanos al pliegue inicial
    const rect = element.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      return;
    }

    element.classList.add("opacity-0", "translate-y-4");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            window.requestAnimationFrame(() => {
              element.classList.remove("opacity-0", "translate-y-4");
            });
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px 24px 0px",
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${className}`.trim()}
    >
      {children}
    </div>
  );
}
