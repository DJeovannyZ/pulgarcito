"use client";

import Link from "next/link";
import { Heart, HeartOff, Trash2 } from "lucide-react";

import { DestinationGrid } from "@/components/destinations/destination-grid";
import { useFavorites } from "@/components/favorites/favorites-provider";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { destinations } from "@/data/destinations";

export function FavoritesList() {
  const { favorites, hydrated, clearFavorites } = useFavorites();

  const saved = favorites
    .map((slug) => destinations.find((destination) => destination.slug === slug))
    .filter((destination): destination is (typeof destinations)[number] => Boolean(destination));

  if (!hydrated) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-3xl border border-line bg-panel">
            <Skeleton className="aspect-[4/3] rounded-none" />
            <div className="space-y-3 p-5">
              <Skeleton className="h-3 w-24 rounded-full" />
              <Skeleton className="h-6 w-2/3 rounded-full" />
              <Skeleton className="h-3 w-full rounded-full" />
            </div>
          </div>
        ))}
        <p className="sr-only">Cargando tus favoritos guardados en este navegador…</p>
      </div>
    );
  }

  if (saved.length === 0) {
    return (
      <EmptyState
        icon={HeartOff}
        title="Todavía no guardas ningún destino"
        description="Toca el corazón en cualquier ficha o tarjeta para armar tu lista. Se guarda en este navegador, sin cuentas ni registro."
        action={
          <Link
            href="/destinos"
            className="inline-flex items-center gap-2 rounded-full bg-ember px-4 py-2.5 text-sm font-semibold text-canvas transition hover:bg-ember-soft"
          >
            Explorar los 25 destinos
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-panel/50 px-4 py-3">
        <p className="inline-flex items-center gap-2 text-sm text-cream/80">
          <Heart className="size-4 fill-ember text-ember" aria-hidden="true" />
          {saved.length} {saved.length === 1 ? "destino guardado" : "destinos guardados"}
          <span className="hidden text-xs text-muted sm:inline">
            · almacenados en este navegador
          </span>
        </p>
        <button
          type="button"
          onClick={clearFavorites}
          className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-muted transition hover:border-red-400/40 hover:text-red-300"
        >
          <Trash2 className="size-3.5" aria-hidden="true" />
          Vaciar lista
        </button>
      </div>

      <DestinationGrid destinations={saved} className="mt-6" />
    </div>
  );
}
