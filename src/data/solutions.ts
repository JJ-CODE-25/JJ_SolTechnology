import type { SolutionConcept } from "@/types";

export const SOLUTION_CONCEPTS: SolutionConcept[] = [
  {
    id: "solucion-soporte-preventivo",
    title: "Esquema de mantenimiento preventivo y control de equipos",
    serviceSlug: "soporte-tecnico-y-mantenimiento",
    serviceLabel: "Soporte técnico y mantenimiento",
    badge: "Ejemplo ilustrativo",
    problem:
      "Equipos de trabajo que se vuelven lentos, se recalientan o presentan fallas inesperadas justo en momentos críticos de atención o cierre.",
    implementation:
      "Se puede implementar un plan periódico de limpieza física y lógica, actualización controlada del sistema, verificación de almacenamiento y registro básico de estado por equipo.",
    beneficiaries:
      "Oficinas pequeñas, consultorios, comercios y profesionales independientes que dependen de sus computadores a diario.",
    capabilities: [
      "Mantenimiento preventivo",
      "Optimización de sistema",
      "Historial técnico",
    ],
    icon: "wrench",
  },
  {
    id: "solucion-red-estable",
    title: "Red de oficina ordenada con cobertura Wi-Fi segmentada",
    serviceSlug: "redes-e-infraestructura",
    serviceLabel: "Redes e infraestructura",
    badge: "Concepto demostrativo",
    problem:
      "Cortes frecuentes de internet, zonas sin señal inalámbrica y mezcla de equipos administrativos con teléfonos de visitantes en la misma red.",
    implementation:
      "Se puede diseñar la distribución de routers o puntos de acceso, organizar el cableado básico y separar la red interna de trabajo de la red para invitados.",
    beneficiaries:
      "Locales comerciales, oficinas administrativas y espacios de trabajo compartido en Pereira, Dosquebradas y Santa Rosa de Cabal.",
    capabilities: [
      "Cobertura Wi-Fi estable",
      "Segmentación de red",
      "Diagnóstico de conectividad",
    ],
    icon: "network",
  },
  {
    id: "solucion-web-empresarial",
    title: "Plataforma web corporativa o herramienta de gestión a medida",
    serviceSlug: "desarrollo-de-software-a-medida",
    serviceLabel: "Desarrollo de software a medida",
    badge: "Concepto demostrativo",
    problem:
      "Negocios que dependen únicamente de mensajes dispersos para mostrar lo que hacen o llevan el control operativo en archivos desordenados.",
    implementation:
      "Se puede construir un sitio web rápido, adaptable a celulares y optimizado para buscadores, o una aplicación web interna enfocada en el flujo exacto del negocio.",
    beneficiaries:
      "Emprendimientos en crecimiento, pymes de servicios y profesionales que buscan presencia digital seria y herramientas propias.",
    capabilities: [
      "Diseño mobile-first",
      "Arquitectura modular",
      "SEO técnico base",
    ],
    icon: "code",
  },
  {
    id: "solucion-flujo-automatizado",
    title: "Flujo automatizado de solicitudes, formularios y reportes",
    serviceSlug: "automatizacion-de-procesos",
    serviceLabel: "Automatización de procesos",
    badge: "Ejemplo ilustrativo",
    problem:
      "Tiempo perdido transcribiendo manualmente información desde chats o formularios hacia hojas de cálculo, correos o reportes repetitivos.",
    implementation:
      "Se puede integrar la captura estructurada de datos con validación previa, generación automática de resúmenes y envío ordenado al canal de seguimiento elegido.",
    beneficiaries:
      "Equipos administrativos, negocios de servicios y comercios con tareas operativas repetitivas.",
    capabilities: [
      "Integración digital",
      "Menos errores manuales",
      "Ahorro de tiempo",
    ],
    icon: "workflow",
  },
  {
    id: "solucion-respaldo-seguridad",
    title: "Sistema de copias de respaldo programadas e higiene digital",
    serviceSlug: "seguridad-informatica-y-respaldos",
    serviceLabel: "Seguridad informática y copias de respaldo",
    badge: "Ejemplo ilustrativo",
    problem:
      "Información contable, documentos de clientes y archivos clave guardados en un solo computador sin respaldo externo ante daños o pérdida.",
    implementation:
      "Se puede configurar un esquema de respaldo automático (local y en nube), buenas prácticas de acceso y contraseñas, y verificación periódica de recuperación.",
    beneficiaries:
      "Pymes, despachos profesionales y negocios que necesitan proteger la continuidad de su información.",
    capabilities: [
      "Respaldo local y nube",
      "Protección preventiva",
      "Continuidad operativa",
    ],
    icon: "shield",
  },
  {
    id: "solucion-ruta-tecnologica",
    title: "Diagnóstico y hoja de ruta antes de invertir en tecnología",
    serviceSlug: "asesoria-y-consultoria-tecnologica",
    serviceLabel: "Asesoría y consultoría tecnológica",
    badge: "Concepto demostrativo",
    problem:
      "Incertidumbre al comprar equipos, contratar software o renovar infraestructura sin saber qué necesita realmente el negocio en su etapa actual.",
    implementation:
      "Se puede realizar un levantamiento práctico de requerimientos, evaluar opciones compatibles con el presupuesto y definir prioridades paso a paso.",
    beneficiaries:
      "Emprendedores que están iniciando operaciones o negocios que planean modernizarse con criterio técnico.",
    capabilities: [
      "Evaluación objetiva",
      "Plan por etapas",
      "Optimización de inversión",
    ],
    icon: "compass",
  },
];
