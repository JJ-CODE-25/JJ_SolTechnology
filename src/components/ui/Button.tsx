import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "outline" | "outlineLight";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseButtonProps & {
  href: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "href" | "children">;

type NativeButtonProps = BaseButtonProps & {
  href?: undefined;
  external?: never;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-electric text-white shadow-[0_0_20px_-4px_rgba(22,139,255,0.5)] hover:bg-brand-electric-hover hover:shadow-[0_0_26px_-2px_rgba(34,211,238,0.55)] focus-visible:outline-brand-cyan-light",
  secondary:
    "bg-brand-navy text-white shadow-sm hover:bg-brand-navy-dark focus-visible:outline-brand-cyan-light",
  outline:
    "border border-brand-navy/20 bg-white text-brand-navy hover:border-brand-electric hover:text-brand-electric focus-visible:outline-brand-electric",
  outlineLight:
    "border border-brand-cyan-light/35 bg-white/5 text-white backdrop-blur-sm hover:border-brand-cyan-light hover:bg-brand-cyan-light/10 focus-visible:outline-brand-cyan-light",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs sm:text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

/**
 * Botón reutilizable con soporte unificado para acciones (<button>),
 * rutas internas de Next.js (<Link>) y enlaces externos seguros (<a>).
 */
export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if ("href" in rest && rest.href !== undefined) {
    const { href, external, ...anchorProps } = rest;
    const isExternalProtocol =
      external ||
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:");

    if (isExternalProtocol) {
      const openInNewTab = href.startsWith("http://") || href.startsWith("https://");
      return (
        <a
          href={href}
          className={classes}
          target={openInNewTab ? "_blank" : undefined}
          rel={openInNewTab ? "noopener noreferrer" : undefined}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "children"
  >;

  return (
    <button type={buttonProps.type ?? "button"} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
