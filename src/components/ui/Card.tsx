import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  variant?: "default" | "accent" | "dark" | "glass" | "glassAccent";
  interactive?: boolean;
  className?: string;
}

const CARD_VARIANTS: Record<NonNullable<CardProps["variant"]>, string> = {
  default:
    "border border-slate-200 bg-surface-card text-ink shadow-xs hover:border-brand-electric/40 hover:shadow-md",
  accent:
    "border border-brand-electric/30 bg-surface-card text-ink shadow-sm ring-1 ring-brand-electric/10",
  dark:
    "border border-white/10 bg-brand-navy-dark/70 text-white shadow-sm",
  glass:
    "border border-white/10 bg-panel/85 text-white backdrop-blur-sm shadow-lg",
  glassAccent:
    "border border-brand-cyan-light/30 bg-panel-elevated/90 text-white backdrop-blur-sm shadow-[0_0_32px_-12px_rgba(34,211,238,0.3)]",
};

const INTERACTIVE_CLASSES =
  "hover:-translate-y-1 hover:border-brand-cyan-light/45 hover:shadow-[0_0_30px_-8px_rgba(34,211,238,0.28)] motion-reduce:hover:translate-y-0";

/**
 * Contenedor visual reutilizable para tarjetas claras y paneles dark-glass.
 */
export function Card({
  children,
  variant = "default",
  interactive = false,
  className = "",
}: CardProps) {
  return (
    <div
      className={`rounded-2xl p-6 transition-all duration-300 ${CARD_VARIANTS[variant]} ${
        interactive ? INTERACTIVE_CLASSES : ""
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
