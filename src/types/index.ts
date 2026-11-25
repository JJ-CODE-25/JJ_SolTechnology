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
  summary: string;
  highlights: string[];
  modalities: AttendanceModality[];
  icon: ServiceIconKey;
}

export interface SolutionDemo {
  id: string;
  title: string;
  category: string;
  badge: "Demostración técnica" | "Prototipo de referencia";
  problem: string;
  approach: string;
  stack: string[];
  icon: ServiceIconKey;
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
