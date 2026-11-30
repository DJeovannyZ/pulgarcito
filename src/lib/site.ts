const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL ?? null;
const fallbackUrl = vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000";

export const SITE = {
  name: "Pulgarcito",
  title: "Pulgarcito — Guía de El Salvador",
  tagline: "El Salvador, en corto.",
  description:
    "Guía editorial de 25 destinos turísticos de El Salvador: playas, pueblos, volcanes y arqueología, con clima en vivo y mapa interactivo.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl).replace(/\/$/, ""),
  github: "https://github.com/DJeovannyZ/pulgarcito",
  author: "DJeovannyZ",
  locale: "es_SV",
} as const;
