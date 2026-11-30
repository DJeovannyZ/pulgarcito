"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Compass, Layers, Loader2, MapPin, Navigation } from "lucide-react";

import { destinations } from "@/data/destinations";
import { CATEGORIES, CATEGORY_ORDER } from "@/lib/categories";
import { cn } from "@/lib/utils";
import type { DestinationCategory } from "@/types/destination";

const MapView = dynamic(() => import("@/components/map/map-view"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full min-h-[420px] place-items-center bg-panel">
      <div className="flex flex-col items-center gap-3 text-muted">
        <Loader2 className="size-6 animate-spin text-ember" aria-hidden="true" />
        <p className="text-xs tracking-[0.18em] uppercase">Cargando mapa…</p>
      </div>
    </div>
  ),
});

export function MapExplorer() {
  const searchParams = useSearchParams();
  const urlSlug = searchParams.get("destino");
  const urlDestination = destinations.find((destination) => destination.slug === urlSlug) ?? null;

  const [selection, setSelection] = useState<string | null | undefined>(undefined);
  const [categoryOverride, setCategoryOverride] = useState<DestinationCategory | "" | undefined>(
    undefined,
  );

  const selectedSlug = selection === undefined ? (urlDestination?.slug ?? null) : selection;
  const category = categoryOverride === undefined ? "" : categoryOverride;

  const visible = useMemo(
    () =>
      category
        ? destinations.filter((destination) => destination.category === category)
        : destinations,
    [category],
  );

  const selected = destinations.find((destination) => destination.slug === selectedSlug) ?? null;

  function chooseCategory(next: DestinationCategory | "") {
    setCategoryOverride(next);
    setSelection(null);
  }

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-3xl border border-line bg-panel/60 p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">
          <Layers className="size-3.5 text-ember" aria-hidden="true" />
          Filtrar por categoría
        </div>
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          <button
            type="button"
            onClick={() => chooseCategory("")}
            aria-pressed={!category}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition",
              !category
                ? "border-cream/25 bg-cream/10 text-cream"
                : "border-line text-muted hover:border-ember/40 hover:text-cream",
            )}
          >
            Todas
          </button>
          {CATEGORY_ORDER.map((key) => {
            const meta = CATEGORIES[key];
            const Icon = meta.icon;
            const active = category === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => chooseCategory(active ? "" : key)}
                aria-pressed={active}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition",
                  active
                    ? meta.chip
                    : "border-line text-muted hover:border-ember/40 hover:text-cream",
                )}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                {meta.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[360px_1fr]">
        <div className="flex flex-col overflow-hidden rounded-3xl border border-line bg-panel/60 lg:order-1">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div>
              <p className="text-[10px] tracking-[0.2em] text-muted uppercase">En el mapa</p>
              <p className="mt-0.5 font-display text-xl text-cream">
                {visible.length} {visible.length === 1 ? "lugar" : "lugares"}
              </p>
            </div>
            <Compass className="size-5 text-ember" aria-hidden="true" />
          </div>

          <ul className="max-h-[300px] overflow-y-auto p-2 lg:max-h-[560px]">
            {visible.map((destination) => {
              const meta = CATEGORIES[destination.category];
              const active = selectedSlug === destination.slug;
              return (
                <li key={destination.slug}>
                  <button
                    type="button"
                    onClick={() => setSelection(destination.slug)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition",
                      active ? "bg-ember/10" : "hover:bg-canvas/60",
                    )}
                  >
                    <span
                      className={cn("size-2.5 shrink-0 rounded-full", meta.dot)}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block truncate text-sm font-medium",
                          active ? "text-ember" : "text-cream",
                        )}
                      >
                        {destination.name}
                      </span>
                      <span className="block truncate text-[11px] text-muted">
                        {destination.department}
                      </span>
                    </span>
                    {active ? (
                      <Navigation className="size-3.5 shrink-0 text-ember" aria-hidden="true" />
                    ) : (
                      <MapPin className="size-3.5 shrink-0 text-line" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative order-first min-h-[460px] overflow-hidden rounded-3xl border border-line lg:order-2 lg:min-h-[620px]">
          <MapView destinations={visible} selectedSlug={selectedSlug} onSelect={setSelection} />

          {selected ? (
            <div className="pointer-events-none absolute inset-x-3 bottom-3 z-[500] sm:inset-x-auto sm:right-3 sm:bottom-3 sm:max-w-sm">
              <div className="pointer-events-auto rounded-2xl border border-line bg-canvas/95 p-4 shadow-2xl backdrop-blur">
                <p className="text-[10px] tracking-[0.18em] text-muted uppercase">
                  {CATEGORIES[selected.category].singular} · {selected.department}
                </p>
                <p className="mt-1 font-display text-xl text-cream">{selected.name}</p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                  {selected.summary}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <a
                    href={`/destinos/${selected.slug}`}
                    className="inline-flex rounded-full bg-ember px-3 py-1.5 text-[11px] font-semibold text-canvas transition hover:bg-ember-soft"
                  >
                    Ver ficha
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelection(null)}
                    className="inline-flex rounded-full border border-line px-3 py-1.5 text-[11px] font-medium text-muted transition hover:text-cream"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-muted">
        Mapa con teselas oscuras de Esri y datos de OpenStreetMap. Toca un marcador para ver el
        resumen y abrir la ficha completa. Las ubicaciones son aproximadas y sirven como referencia
        de viaje.
      </p>
    </div>
  );
}
