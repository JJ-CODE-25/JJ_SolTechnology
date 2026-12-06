import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SITE_CONFIG } from "@/data/site";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const defaultTitle = `${SITE_CONFIG.brand.name} | ${SITE_CONFIG.brand.slogan}`;
const defaultDescription =
  "Servicios de ingeniería de sistemas, soporte técnico, redes, desarrollo de software a medida, automatización de procesos, seguridad informática y consultoría en Pereira, Dosquebradas y Santa Rosa de Cabal. Atención presencial y remota.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${SITE_CONFIG.brand.name}`,
  },
  description: defaultDescription,
  applicationName: SITE_CONFIG.brand.name,
  authors: [{ name: SITE_CONFIG.owner.name }],
  creator: SITE_CONFIG.owner.name,
  publisher: SITE_CONFIG.brand.name,
  keywords: [
    "JJ SolTechnology",
    "Ingeniero de Sistemas Pereira",
    "soporte técnico Pereira",
    "mantenimiento de computadores Dosquebradas",
    "redes e infraestructura Santa Rosa de Cabal",
    "desarrollo de software a medida",
    "automatización de procesos",
    "seguridad informática y respaldos",
    "consultoría tecnológica Risaralda",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/",
    siteName: SITE_CONFIG.brand.name,
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
