import { ImageResponse } from "next/og";

export const alt = "Guía Suplementos — guías de compra en Argentina";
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
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#F4592F",
              color: "#111111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            GS
          </div>
          <div style={{ fontSize: 32 }}>Guía Suplementos</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 980, color: "#F4592F" }}>
            Criterio para comprar suplementos en Argentina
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
