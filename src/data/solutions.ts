import type { SolutionCase } from "@/types";

export const SOLUTION_CASES: SolutionCase[] = [
  {
    id: "computador-lento-o-se-calienta",
    title: "¿Tu computador se calienta o cada vez funciona más lento?",
    description:
      "La acumulación de polvo puede afectar la refrigeración y provocar fallas. Un mantenimiento preventivo, junto con la optimización del sistema y la limpieza de archivos innecesarios, ayuda a mejorar el rendimiento y prolongar la vida útil del equipo.",
    serviceSlug: "soporte-tecnico-y-mantenimiento",
    imageSrc: "/images/soluciones/mantenimiento.webp",
    imageAlt: "Mantenimiento de equipos",
    imageSizes: "(min-width: 1024px) 160px, 128px",
  },
  {
    id: "wifi-sin-cobertura",
    title: "¿El Wi-Fi no llega bien a todos los espacios?",
    description:
      "Conexiones inestables, zonas sin cobertura o dispositivos que pierden conexión pueden dificultar el trabajo y las actividades diarias. Una red bien configurada puede mejorar la conectividad.",
    serviceSlug: "redes-e-infraestructura",
    imageSrc: "/images/soluciones/redes.webp",
    imageAlt: "Redes y conectividad Wi-Fi",
    imageSizes: "(min-width: 1024px) 160px, 128px",
  },
  {
    id: "informacion-en-lugares-dispersos",
    title: "¿Todavía gestionas tu negocio con cuadernos y archivos dispersos?",
    description:
      "Registrar clientes, citas, pedidos o información en diferentes lugares puede dificultar el control. Una aplicación web adaptada a tu operación puede centralizar esa información.",
    serviceSlug: "desarrollo-de-software-a-medida",
    imageSrc: "/images/soluciones/desarrollo.webp",
    imageAlt: "Desarrollo de aplicaciones",
    imageSizes: "(min-width: 1024px) 160px, 128px",
  },
  {
    id: "tareas-repetitivas",
    title: "¿Pierdes demasiado tiempo haciendo las mismas tareas?",
    description:
      "Copiar información, elaborar reportes o repetir registros manualmente consume tiempo y aumenta la posibilidad de errores. Es posible automatizar parte de esas actividades.",
    serviceSlug: "automatizacion-de-procesos",
    imageSrc: "/images/soluciones/automatizacion.webp",
    imageAlt: "Automatización de tareas",
    imageSizes: "(min-width: 1024px) 120px, 100px",
  },
];
