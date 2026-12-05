import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { getSiteUrl } from "@/lib/seo";

const homeTitle = `${SITE_CONFIG.brand.name} | ${SITE_CONFIG.brand.slogan}`;
const homeDescription =
  "Soluciones tecnológicas en Pereira, Santa Rosa de Cabal y Dosquebradas (presencial y remoto): soporte técnico, redes, software a medida, automatización, seguridad informática y consultoría tecnológica.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/",
    siteName: SITE_CONFIG.brand.name,
    title: homeTitle,
    description: homeDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
};

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.brand.name,
    slogan: SITE_CONFIG.brand.slogan,
    description: homeDescription,
    url: siteUrl,
    logo: `${siteUrl}${SITE_CONFIG.brand.logoPath}`,
    email: SITE_CONFIG.contact.email,
    telephone: `+${SITE_CONFIG.contact.whatsappInternational}`,
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.owner.name,
      jobTitle: SITE_CONFIG.owner.title,
    },
    areaServed: SITE_CONFIG.coverage.cities,
    sameAs: [SITE_CONFIG.contact.instagramUrl],
    serviceType: SERVICES.map((service) => service.title),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <SolutionsSection />
      <ContactSection />
    </>
  );
}
