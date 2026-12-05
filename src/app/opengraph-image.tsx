import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/site";

export const alt = `${SITE_CONFIG.brand.name} — ${SITE_CONFIG.brand.slogan}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/**
 * Genera la imagen Open Graph (1200x630) para compartir enlaces en WhatsApp y redes sociales,
 * incrustando el logotipo PNG original sin alteraciones dentro de una tarjeta corporativa.
 */
export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    join(process.cwd(), "public/images/logo.png")
  );
  const logoBase64 = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#102B50",
          backgroundImage:
            "radial-gradient(circle at 90% 15%, rgba(22, 139, 255, 0.35), transparent 45%), radial-gradient(circle at 10% 90%, rgba(6, 182, 212, 0.25), transparent 45%)",
          padding: "56px 64px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#FFFFFF",
              borderRadius: "20px",
              padding: "14px 20px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoBase64}
              alt={SITE_CONFIG.brand.name}
              width={132}
              height={90}
              style={{ objectFit: "contain" }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "40px", fontWeight: 700, letterSpacing: "-0.02em" }}>
              {SITE_CONFIG.brand.name}
            </span>
            <span style={{ fontSize: "24px", fontWeight: 600, color: "#22D3EE", marginTop: "4px" }}>
              {SITE_CONFIG.brand.slogan}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "44px", fontWeight: 700, lineHeight: 1.2 }}>
            Soluciones tecnológicas claras y confiables para tu negocio
          </div>
          <div style={{ fontSize: "24px", color: "#CBD5E1" }}>
            Soporte técnico · Redes · Software a medida · Automatización · Seguridad · Consultoría
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#E2E8F0",
          }}
        >
          <span>{SITE_CONFIG.owner.name} · {SITE_CONFIG.owner.title}</span>
          <span style={{ color: "#22D3EE", fontWeight: 600 }}>
            Pereira · Santa Rosa de Cabal · Dosquebradas
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
