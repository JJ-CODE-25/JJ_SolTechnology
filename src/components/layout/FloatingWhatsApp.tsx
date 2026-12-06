import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { buildWhatsAppUrl } from "@/lib/contact";

/**
 * Botón flotante global de WhatsApp en la esquina inferior derecha.
 * En escritorio muestra el texto al pasar el cursor o enfocar con teclado;
 * en móviles conserva únicamente el botón circular para no obstruir contenido.
 */
export function FloatingWhatsApp() {
  const whatsappDirectUrl = buildWhatsAppUrl();

  return (
    <div className="animate-wa-enter fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <a
        href={whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="¡Hablemos por WhatsApp! Abrir chat directo en WhatsApp (se abre en una nueva pestaña)"
        className="group relative flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      >
        {/* Etiqueta visible solo en escritorio al hacer hover o foco */}
        <span
          aria-hidden="true"
          className="pointer-events-none hidden translate-x-2 items-center rounded-full border border-[#25D366]/40 bg-canvas/95 px-4 py-2 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:translate-x-0 motion-reduce:transition-none md:flex"
        >
          ¡Hablemos por WhatsApp!
        </span>

        <span className="animate-wa-float relative inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_-6px_rgba(37,211,102,0.6)] transition-all duration-200 group-hover:[animation-play-state:paused] group-hover:scale-105 group-hover:bg-[#20BD5A] group-active:scale-95 motion-reduce:transition-none motion-reduce:group-hover:scale-100 md:h-14 md:w-14">
          {/* Halo de pulso discreto alrededor del botón */}
          <span
            aria-hidden="true"
            className="animate-wa-pulse pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
          />
          <WhatsAppIcon className="relative h-7 w-7 transition-transform duration-200 group-hover:rotate-6 motion-reduce:transition-none motion-reduce:group-hover:rotate-0" />
        </span>
      </a>
    </div>
  );
}
