import type { LucideIcon } from "lucide-react";
import {
  Code2,
  Compass,
  Network,
  ShieldCheck,
  Workflow,
  Wrench,
} from "lucide-react";
import type { ServiceIconKey } from "@/types";

const ICON_MAP: Record<ServiceIconKey, LucideIcon> = {
  wrench: Wrench,
  network: Network,
  code: Code2,
  workflow: Workflow,
  shield: ShieldCheck,
  compass: Compass,
};

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

/**
 * Mapea claves serializables de datos a iconos vectoriales de lucide-react.
 */
export function ServiceIcon({ icon, className = "h-5 w-5" }: ServiceIconProps) {
  const IconComponent = ICON_MAP[icon];
  return <IconComponent className={className} aria-hidden="true" />;
}
