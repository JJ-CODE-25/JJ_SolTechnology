import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "soporte-tecnico",
    slug: "soporte-tecnico-y-mantenimiento",
    title: "Soporte técnico y mantenimiento",
    summary:
      "Diagnóstico, mantenimiento preventivo y correctivo para equipos de cómputo, garantizando continuidad operativa y óptimo desempeño.",
    highlights: [
      "Mantenimiento preventivo de hardware y software",
      "Optimización de rendimiento y limpieza del sistema",
      "Instalación y configuración de herramientas de trabajo",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "wrench",
  },
  {
    id: "redes-infraestructura",
    slug: "redes-e-infraestructura",
    title: "Redes e infraestructura",
    summary:
      "Diseño, organización y mejora de redes locales cableadas e inalámbricas para hogares, oficinas y negocios en crecimiento.",
    highlights: [
      "Configuración de routers, switches y puntos de acceso Wi-Fi",
      "Segmentación básica y mejora de cobertura estable",
      "Diagnóstico de conectividad y organización de red",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "network",
  },
  {
    id: "desarrollo-software",
    slug: "desarrollo-de-software-a-medida",
    title: "Desarrollo de software a medida",
    summary:
      "Construcción de aplicaciones web modernas, sitios empresariales y herramientas internas adaptadas a las necesidades reales de tu negocio.",
    highlights: [
      "Sitios web corporativos rápidos, responsivos y optimizados",
      "Aplicaciones web para gestión interna y procesos",
      "Código limpio, mantenible y preparado para crecer",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "code",
  },
  {
    id: "automatizacion-procesos",
    slug: "automatizacion-de-procesos",
    title: "Automatización de procesos",
    summary:
      "Reducción de tareas manuales repetitivas mediante flujos digitales, integraciones y scripts que ahorran tiempo y reducen errores.",
    highlights: [
      "Generación automatizada de reportes y documentos",
      "Integración entre formularios, correo y hojas de cálculo",
      "Flujos digitales para seguimiento operativo",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "workflow",
  },
  {
    id: "seguridad-respaldos",
    slug: "seguridad-informatica-y-respaldos",
    title: "Seguridad informática y copias de respaldo",
    summary:
      "Protección preventiva de equipos, cuentas e información crítica mediante buenas prácticas de seguridad y estrategias de respaldo.",
    highlights: [
      "Esquemas de copias de seguridad locales y en la nube",
      "Revisión de higiene digital, contraseñas y accesos",
      "Mitigación de riesgos comunes y recuperación de datos",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "shield",
  },
  {
    id: "asesoria-consultoria",
    slug: "asesoria-y-consultoria-tecnologica",
    title: "Asesoría y consultoría tecnológica",
    summary:
      "Acompañamiento estratégico para tomar decisiones acertadas sobre compra de equipos, herramientas digitales y arquitectura tecnológica.",
    highlights: [
      "Evaluación técnica antes de invertir en tecnología",
      "Hoja de ruta de digitalización para emprendimientos",
      "Soporte en selección de software e infraestructura",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "compass",
  },
];
