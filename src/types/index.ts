export type AttendanceModality = "Presencial" | "Remoto";

export type ServiceIconKey =
  | "wrench"
  | "network"
  | "code"
  | "workflow"
  | "shield"
  | "compass";

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  idealFor: string;
  summary: string;
  highlights: string[];
  modalities: AttendanceModality[];
  icon: ServiceIconKey;
}

/**
 * Concepto demostrativo de solución.
 * Preparado con campos opcionales para incorporar proyectos reales,
 * capturas, resultados y testimonios en futuras etapas.
 */
export interface SolutionConcept {
  id: string;
  title: string;
  serviceSlug: string;
  serviceLabel: string;
  badge: "Concepto demostrativo" | "Ejemplo ilustrativo";
  problem: string;
  implementation: string;
  beneficiaries: string;
  capabilities: string[];
  icon: ServiceIconKey;
  /** Campos opcionales reservados para futuros proyectos reales con clientes */
  imageUrl?: string;
  clientOutcome?: string;
}

export interface WorkPillar {
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export interface HomeContent {
  hero: {
    badge: string;
    headline: string;
    featuredText: string;
    subheadline: string;
    cardTitle: string;
    services: string[];
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    description: string;
    ctaText: string;
    ctaButtonLabel: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    pillars: WorkPillar[];
  };
  solutionsSection: {
    eyebrow: string;
    title: string;
    description: string;
    transparencyNote: string;
  };
  contactSection: {
    eyebrow: string;
    title: string;
    description: string;
  };
}

export interface QuoteFormPayload {
  name: string;
  contactMethod: "WhatsApp" | "Correo";
  contactValue: string;
  serviceTitle: string;
  modality: AttendanceModality;
  city: string;
  details: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    slogan: string;
    logoPath: string;
    logoWidth: number;
    logoHeight: number;
  };
  owner: {
    name: string;
    title: string;
    bioSummary: string;
  };
  coverage: {
    cities: string[];
    modalities: AttendanceModality[];
    note: string;
  };
  contact: {
    whatsappDisplay: string;
    whatsappInternational: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  navigation: NavItem[];
}
