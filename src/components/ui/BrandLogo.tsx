import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

interface BrandLogoProps {
  surface?: "light" | "dark";
  showText?: boolean;
  showSlogan?: boolean;
  priority?: boolean;
  size?: "sm" | "md" | "lg";
}

const IMAGE_HEIGHT_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-8 w-auto",
  md: "h-10 w-auto",
  lg: "h-12 w-auto",
};

/**
 * Muestra el logotipo WebP original de JJ SolTechnology respetando sus
 * colores, transparencia y proporciones exactas (596x406).
 */
export function BrandLogo({
  surface = "light",
  showText = true,
  showSlogan = false,
  priority = false,
  size = "md",
}: BrandLogoProps) {
  const isDark = surface === "dark";

  return (
    <span className="inline-flex shrink-0 items-center gap-3">
      <span
        className={
          isDark
            ? "inline-flex shrink-0 items-center justify-center rounded-xl border border-brand-cyan-light/30 bg-white px-2 py-1.5 shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)]"
            : "inline-flex shrink-0 items-center justify-center"
        }
      >
        <Image
          src={SITE_CONFIG.brand.logoPath}
          alt={`Logotipo de ${SITE_CONFIG.brand.name}`}
          width={SITE_CONFIG.brand.logoWidth}
          height={SITE_CONFIG.brand.logoHeight}
          priority={priority}
          className={`${IMAGE_HEIGHT_CLASSES[size]} object-contain`}
        />
      </span>

      {showText && (
        <span className="flex flex-col leading-tight">
          <span
            className={`whitespace-nowrap text-base font-bold tracking-tight sm:text-lg ${
              isDark ? "text-white" : "text-brand-navy"
            }`}
          >
            {SITE_CONFIG.brand.name}
          </span>
          {showSlogan && (
            <span
              className={`text-xs font-medium ${
                isDark ? "text-brand-cyan-light" : "text-ink-muted"
              }`}
            >
              {SITE_CONFIG.brand.slogan}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
