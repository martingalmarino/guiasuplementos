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
          background: "#F4592F",
          color: "#111111",
          fontSize: 72,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        GS
      </div>
    ),
    { ...size },
  );
}
