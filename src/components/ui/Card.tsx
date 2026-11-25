import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  variant?: "default" | "accent" | "dark";
  className?: string;
}

const CARD_VARIANTS: Record<NonNullable<CardProps["variant"]>, string> = {
  default:
    "border border-slate-200 bg-surface-card text-ink shadow-xs hover:border-brand-electric/40 hover:shadow-md",
  accent:
    "border border-brand-electric/30 bg-surface-card text-ink shadow-sm ring-1 ring-brand-electric/10",
  dark:
    "border border-white/10 bg-brand-navy-dark/70 text-white shadow-sm",
};

/**
 * Contenedor visual reutilizable para tarjetas de servicios, soluciones y contacto.
 */
export function Card({
  children,
  variant = "default",
  className = "",
}: CardProps) {
  return (
    <div
      className={`rounded-2xl p-6 transition-all duration-200 ${CARD_VARIANTS[variant]} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
