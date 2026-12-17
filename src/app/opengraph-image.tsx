import { site } from "@/config/site";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const isotipoSrc = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/brand/icon-512.png")).toString("base64")}`;

export const alt = "Guías de suplementos deportivos en Argentina";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          color: "#111111",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* Satori no dibuja el trazo de la cápsula; el PNG es el isotipo aprobado. */}
          <img src={isotipoSrc} width={64} height={64} alt="" />
          <div style={{ fontSize: 32 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 980, color: "#F4592F" }}>
            Suplementos deportivos en Argentina, explicados con criterio
          </div>
          <div style={{ marginTop: 24, fontSize: 28, color: "#333333" }}>
            Guías de Mercado Libre · Creatina, proteína, pre-entreno
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
