import type { SolutionDemo } from "@/types";

export const SOLUTION_DEMOS: SolutionDemo[] = [
  {
    id: "demo-portal-pyme",
    title: "Portal empresarial con captación y cotización directa",
    category: "Desarrollo web",
    badge: "Demostración técnica",
    problem:
      "Negocios locales que pierden oportunidades de contacto por no tener una presencia digital clara, rápida y adaptable a celular.",
    approach:
      "Arquitectura web modular con enfoque mobile-first, SEO técnico estructurado y canal directo de cotización hacia WhatsApp y correo.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO Técnico"],
    icon: "code",
  },
  {
    id: "demo-automatizacion-solicitudes",
    title: "Flujo automatizado de solicitudes y registro operativo",
    category: "Automatización de procesos",
    badge: "Prototipo de referencia",
    problem:
      "Equipos pequeños que transcriben manualmente mensajes de clientes entre formularios, hojas de cálculo y correos.",
    approach:
      "Estandarización de entrada de datos con validación previa, clasificación automática por tipo de servicio y notificación inmediata.",
    stack: ["Formularios Web", "Validación Tipada", "Integración Digital"],
    icon: "workflow",
  },
  {
    id: "demo-red-respaldo",
    title: "Esquema de red estable y copias de seguridad programadas",
    category: "Redes y respaldo",
    badge: "Prototipo de referencia",
    problem:
      "Oficinas o comercios con caídas frecuentes de Wi-Fi y archivos importantes guardados en un único equipo sin copia de respaldo.",
    approach:
      "Reorganización de cobertura inalámbrica, separación básica de red de trabajo e invitados y rutina periódica de respaldo automatizado.",
    stack: ["Redes LAN/Wi-Fi", "Respaldo 3-2-1", "Continuidad Operativa"],
    icon: "shield",
  },
  {
    id: "demo-mesa-ayuda",
    title: "Bitácora estructurada de mantenimiento preventivo",
    category: "Soporte técnico",
    badge: "Demostración técnica",
    problem:
      "Falta de visibilidad sobre el estado de los equipos de cómputo, fechas de último mantenimiento y fallas recurrentes.",
    approach:
      "Inventario técnico ligero por equipo con historial de revisiones, diagnóstico de rendimiento y recomendaciones preventivas.",
    stack: ["Diagnóstico Técnico", "Mantenimiento Preventivo", "Documentación"],
    icon: "wrench",
  },
];
