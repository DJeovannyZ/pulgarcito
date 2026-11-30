import Link from "next/link";
import { ArrowRight, Compass, MapPin } from "lucide-react";

import { ActionLink } from "@/components/ui/action-link";

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[85svh] place-items-center pt-24 pb-16">
      <div className="max-w-2xl text-center">
        <p className="font-display text-[clamp(6rem,18vw,12rem)] leading-none tracking-tight text-line">
          404
        </p>
        <span className="mx-auto -mt-4 grid size-14 place-items-center rounded-full border border-line bg-panel text-ember">
          <Compass className="size-6" aria-hidden="true" />
        </span>
        <h1 className="mt-6 font-display text-4xl leading-tight text-cream md:text-5xl">
          Este destino no está en el mapa.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          La página que buscas no existe o cambió de ruta. Vuelve al catálogo y sigue explorando: el
          país entero cabe en 25 fichas.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ActionLink href="/destinos">Ver los destinos</ActionLink>
          <Link
            href="/mapa"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-3 text-sm font-medium text-cream transition hover:border-ember/50 hover:text-ember"
          >
            <MapPin className="size-4" aria-hidden="true" />
            Abrir el mapa
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
