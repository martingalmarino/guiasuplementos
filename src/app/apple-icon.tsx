import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "180px",
          height: "180px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1b4f3a",
          color: "#f4f1ea",
          fontSize: 72,
          fontWeight: 650,
          letterSpacing: -2,
        }}
      >
        GS
      </div>
    ),
    { ...size },
  );
}
