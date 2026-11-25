import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "soporte-tecnico",
    slug: "soporte-tecnico-y-mantenimiento",
    title: "Soporte técnico y mantenimiento",
    idealFor: "Equipos de oficina, portátiles y estaciones de trabajo",
    summary:
      "Diagnóstico preciso, mantenimiento preventivo y corrección de fallas para mantener tus equipos rápidos, estables y listos para trabajar.",
    highlights: [
      "Mantenimiento preventivo físico y optimización del sistema",
      "Solución de lentitud, errores de arranque y fallas de software",
      "Instalación y configuración de herramientas productivas",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "wrench",
  },
  {
    id: "redes-infraestructura",
    slug: "redes-e-infraestructura",
    title: "Redes e infraestructura",
    idealFor: "Oficinas, comercios locales y espacios de trabajo",
    summary:
      "Diseño, organización y ajuste de redes cableadas e inalámbricas para lograr conectividad estable, ordenada y sin interrupciones.",
    highlights: [
      "Configuración de routers, switches y cobertura Wi-Fi",
      "Separación básica de red interna y red para invitados",
      "Diagnóstico de caídas, interferencias y cuellos de botella",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "network",
  },
  {
    id: "desarrollo-software",
    slug: "desarrollo-de-software-a-medida",
    title: "Desarrollo de software a medida",
    idealFor: "Emprendimientos, pymes y proyectos con procesos propios",
    summary:
      "Creación de sitios web corporativos y aplicaciones web modernas diseñadas exactamente según el flujo y objetivos de tu negocio.",
    highlights: [
      "Páginas empresariales rápidas, responsivas y optimizadas para SEO",
      "Herramientas web internas para organizar datos y operaciones",
      "Arquitectura limpia y modular pensada para escalar contigo",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "code",
  },
  {
    id: "automatizacion-procesos",
    slug: "automatizacion-de-procesos",
    title: "Automatización de procesos",
    idealFor: "Equipos que buscan ahorrar tiempo en tareas operativas",
    summary:
      "Eliminación de trabajo manual repetitivo mediante flujos digitales e integraciones que conectan tus herramientas de uso diario.",
    highlights: [
      "Estandarización y envío automático de reportes o solicitudes",
      "Conexión entre formularios web, correo y hojas de cálculo",
      "Reducción de errores por transcripción manual de datos",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "workflow",
  },
  {
    id: "seguridad-respaldos",
    slug: "seguridad-informatica-y-respaldos",
    title: "Seguridad informática y copias de respaldo",
    idealFor: "Negocios y profesionales que protegen su información clave",
    summary:
      "Protección preventiva de equipos, cuentas e información importante con esquemas confiables de copias de respaldo y buenas prácticas.",
    highlights: [
      "Implementación de copias de seguridad locales y en la nube",
      "Revisión de accesos, contraseñas y seguridad básica de equipos",
      "Prevención de pérdida de datos ante fallas o incidentes",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "shield",
  },
  {
    id: "asesoria-consultoria",
    slug: "asesoria-y-consultoria-tecnologica",
    title: "Asesoría y consultoría tecnológica",
    idealFor: "Emprendedores y empresas antes de invertir en tecnología",
    summary:
      "Orientación técnica objetiva para elegir equipos, software e infraestructura adecuados sin gastar de más ni improvisar.",
    highlights: [
      "Evaluación técnica de requerimientos antes de comprar equipos",
      "Hoja de ruta tecnológica acorde al presupuesto y etapa del negocio",
      "Acompañamiento técnico para ordenar y modernizar tu operación",
    ],
    modalities: ["Presencial", "Remoto"],
    icon: "compass",
  },
];
