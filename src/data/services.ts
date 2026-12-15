import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "soporte-tecnico",
    slug: "soporte-tecnico-y-mantenimiento",
    title: "Soporte técnico y mantenimiento",
    summary:
      "Atención a computadores lentos, formateo, instalación de programas y mantenimiento preventivo y correctivo.",
    imageSrc: "/images/servicios/mantenimiento.webp",
    imageAlt: "Mantenimiento y soporte técnico de equipos",
  },
  {
    id: "redes-infraestructura",
    slug: "redes-e-infraestructura",
    title: "Redes y conectividad",
    summary:
      "Configuración de Wi-Fi, routers, switches, impresoras en red y diagnóstico de conexiones.",
    imageSrc: "/images/servicios/redes.webp",
    imageAlt: "Redes y conectividad",
  },
  {
    id: "desarrollo-software",
    slug: "desarrollo-de-software-a-medida",
    title: "Desarrollo de software",
    summary:
      "Creación de aplicaciones y herramientas sencillas, adaptadas a necesidades específicas.",
    imageSrc: "/images/servicios/desarrollo.webp",
    imageAlt: "Desarrollo de software",
  },
  {
    id: "automatizacion-procesos",
    slug: "automatizacion-de-procesos",
    title: "Automatización de procesos",
    summary:
      "Optimización de tareas repetitivas mediante herramientas tecnológicas.",
    imageSrc: "/images/servicios/automatizacion.webp",
    imageAlt: "Automatización de procesos",
  },
];
