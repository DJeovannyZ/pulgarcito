import type { Metadata } from "next";

import { FavoritesList } from "@/components/favorites/favorites-list";

export const metadata: Metadata = {
  title: "Favoritos",
  description:
    "Tu lista personal de destinos de El Salvador. Se guarda en tu navegador, sin cuentas ni registro.",
  alternates: {
    canonical: "/favoritos",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function FavoritesPage() {
  return (
    <div className="container-page pt-28 pb-10 md:pt-36">
      <header className="max-w-3xl">
        <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-ember uppercase">
          <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" />
          Tu cuaderno de viaje
        </p>
        <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight text-cream md:text-7xl">
          Mi lista
          <br />
          <em className="text-ember-soft">de pendientes.</em>
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
          Los destinos que marcaste con el corazón quedan guardados en este navegador. No hay
          cuentas, no hay servidor: tu lista es tuya y viaja con este dispositivo.
        </p>
      </header>

      <div className="mt-10">
        <FavoritesList />
      </div>
    </div>
  );
}
