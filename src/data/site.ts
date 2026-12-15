import type { SiteConfig } from "@/types";

export const SITE_CONFIG: SiteConfig = {
  brand: {
    name: "JJ SolTechnology",
    slogan: "Tecnología que transforma.",
    logoPath: "/images/logo.webp",
    logoWidth: 596,
    logoHeight: 406,
  },
  owner: {
    name: "John Jairo Garzón Betancourt",
    title: "Ingeniero de Sistemas",
    bioSummary:
      "Acompañamiento técnico cercano, claro y orientado a resultados para emprendedores, pymes y usuarios que buscan soluciones tecnológicas confiables.",
  },
  coverage: {
    cities: ["Pereira", "Santa Rosa de Cabal", "Dosquebradas"],
    modalities: ["Presencial", "Remoto"],
    note: "Atención presencial en el área metropolitana centro-occidente y soporte remoto para cualquier ubicación.",
  },
  contact: {
    whatsappDisplay: "310 610 8772",
    whatsappInternational: "573106108772",
    email: "jjsoltechnology@gmail.com",
    instagramHandle: "@jjsoltechnology",
    instagramUrl: "https://www.instagram.com/jjsoltechnology/",
  },
  navigation: [
    { label: "Inicio", href: "/#inicio" },
    { label: "Servicios", href: "/#servicios" },
    { label: "Sobre mí", href: "/#sobre-mi" },
    { label: "Soluciones", href: "/#soluciones" },
    { label: "Contacto", href: "/#contacto" },
  ],
};
