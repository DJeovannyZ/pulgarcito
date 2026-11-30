import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt = "Pulgarcito — Guía de destinos de El Salvador";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0a0908",
        color: "#f4efe6",
        padding: "72px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -180,
          right: -120,
          width: 520,
          height: 520,
          borderRadius: 9999,
          background: "#e8622c",
          opacity: 0.18,
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -220,
          left: 240,
          width: 420,
          height: 420,
          borderRadius: 9999,
          background: "#2fb8a6",
          opacity: 0.12,
          display: "flex",
        }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 9999,
            border: "2px solid rgba(232,98,44,0.55)",
            background: "rgba(232,98,44,0.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#e8622c",
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          P
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.4 }}>Pulgarcito</span>
          <span
            style={{
              fontSize: 13,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#a89f93",
            }}
          >
            El Salvador
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <span
          style={{
            fontSize: 15,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "#e8622c",
            fontWeight: 600,
          }}
        >
          Guía editorial · 25 destinos
        </span>
        <span
          style={{
            fontSize: 96,
            lineHeight: 0.95,
            fontWeight: 700,
            letterSpacing: -4,
            maxWidth: 900,
          }}
        >
          El país más pequeño, contado sin prisa.
        </span>
        <span style={{ fontSize: 26, color: "#a89f93", maxWidth: 820 }}>
          Playas, pueblos, volcanes y arqueología. Clima en vivo y mapa interactivo.
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #2a2420",
          paddingTop: 24,
          fontSize: 16,
          color: "#a89f93",
        }}
      >
        <span>Next.js 16 · TypeScript · Tailwind CSS</span>
        <span style={{ color: "#f4efe6" }}>El Salvador · Centroamérica</span>
      </div>
    </div>,
    size,
  );
}
