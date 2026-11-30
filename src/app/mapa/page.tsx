import type { Metadata } from "next";
import { Suspense } from "react";

import { MapExplorer } from "@/components/map/map-explorer";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Mapa",
  description:
    "Mapa interactivo de los 25 destinos de Pulgarcito en El Salvador. Filtra por playa, pueblo, volcán, arqueología, lago o naturaleza.",
  alternates: {
    canonical: "/mapa",
  },
};

function MapFallback() {
  return (
    <div aria-busy="true">
      <Skeleton className="h-[74px] rounded-3xl" />
      <div className="mt-5 grid gap-5 lg:grid-cols-[360px_1fr]">
        <Skeleton className="h-[460px] rounded-3xl lg:h-[620px]" />
        <Skeleton className="h-[460px] rounded-3xl lg:h-[620px]" />
      </div>
      <p className="sr-only">Cargando el mapa interactivo…</p>
    </div>
  );
}

export default function MapPage() {
  return (
    <div className="container-page pt-28 pb-10 md:pt-36">
      <header className="max-w-3xl">
        <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-ember uppercase">
          <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" />
          Geografía del pulgarcito
        </p>
        <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight text-cream md:text-7xl">
          Todo el país,
          <br />
          <em className="text-ember-soft">en un solo mapa.</em>
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
          El Salvador mide poco más de 21,000 km², así que casi todo queda a pocas horas. Usa el
          mapa para ubicar playas, volcanes y pueblos, y arma tu ruta según la categoría que te
          interese.
        </p>
      </header>

      <div className="mt-10">
        <Suspense fallback={<MapFallback />}>
          <MapExplorer />
        </Suspense>
      </div>
    </div>
  );
}
