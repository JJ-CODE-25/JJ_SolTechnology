interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  headingId?: string;
}

/**
 * Encabezado estándar para secciones, manteniendo jerarquía tipográfica y contraste.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  headingId,
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`max-w-2xl ${isCentered ? "mx-auto text-center" : "text-left"}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide uppercase ${
            isDark
              ? "border border-brand-cyan-light/30 bg-brand-electric/10 text-brand-cyan-light shadow-[0_0_18px_-6px_rgba(34,211,238,0.45)]"
              : "bg-brand-electric/10 text-brand-navy"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isDark ? "bg-brand-cyan-light" : "bg-brand-electric"
            }`}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}

      <h2
        id={headingId}
        className={`mt-4 text-3xl font-bold tracking-tight sm:text-4xl ${
          isDark ? "text-white" : "text-brand-navy"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-3 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-slate-300" : "text-ink-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
