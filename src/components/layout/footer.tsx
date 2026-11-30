import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SITE } from "@/lib/site";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

const exploreLinks = [
  { href: "/destinos", label: "Todos los destinos" },
  { href: "/mapa", label: "Mapa interactivo" },
  { href: "/favoritos", label: "Mi lista" },
  { href: "/acerca", label: "Acerca del proyecto" },
];

const dataLinks = [
  { href: "https://open-meteo.com/", label: "Open-Meteo" },
  { href: "https://commons.wikimedia.org/", label: "Wikimedia Commons" },
  { href: "https://www.openstreetmap.org/", label: "OpenStreetMap" },
  { href: "https://www.esri.com/", label: "Esri" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-line bg-panel/40">
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl tracking-tight text-cream">Pulgarcito</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Una guía editorial e independiente de El Salvador. Playas, pueblos, volcanes y
              arqueología, con datos abiertos y clima en vivo.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-xs font-medium text-cream transition hover:border-ember/50 hover:text-ember"
              >
                <GitHubIcon className="size-4" />
                Repositorio
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={`${SITE.github}/blob/main/VIBE_CODING.md`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium text-muted transition hover:border-ember/50 hover:text-ember"
              >
                Bitácora de Vibe Coding
              </a>
            </div>
          </div>

          <nav aria-label="Explorar">
            <h2 className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
              Explorar
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/80 transition hover:text-ember">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Fuentes de datos">
            <h2 className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
              Datos abiertos
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {dataLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cream/80 transition hover:text-ember"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© Pulgarcito. Proyecto académico de Vibe Coding con Next.js.</p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Fotos: Wikimedia Commons</span>
            <span className="text-line">/</span>
            <span>Clima: Open-Meteo</span>
            <span className="text-line">/</span>
            <span>Mapa: Esri + OpenStreetMap</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
