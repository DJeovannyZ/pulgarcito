"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, SearchX, SlidersHorizontal, X } from "lucide-react";

import { DestinationGrid } from "@/components/destinations/destination-grid";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { CATEGORIES, CATEGORY_ORDER } from "@/lib/categories";
import { cn } from "@/lib/utils";
import type { Destination, DestinationCategory, DestinationsResponse } from "@/types/destination";

interface DestinationsExplorerProps {
  initialDestinations: Destination[];
  departments: string[];
  initialQuery: string;
  initialDepartment: string;
  initialCategory: string;
}

function buildQuery(filters: { q: string; department: string; category: string }): string {
  const params = new URLSearchParams();

  if (filters.q) params.set("q", filters.q);
  if (filters.department) params.set("department", filters.department);
  if (filters.category) params.set("category", filters.category);

  const query = params.toString();
  return query ? `?${query}` : "";
}

function ResultsSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="overflow-hidden rounded-3xl border border-line bg-panel">
          <Skeleton className="aspect-[4/3] rounded-none" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-3 w-24 rounded-full" />
            <Skeleton className="h-6 w-2/3 rounded-full" />
            <Skeleton className="h-3 w-full rounded-full" />
            <Skeleton className="h-3 w-4/5 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DestinationsExplorer({
  initialDestinations,
  departments,
  initialQuery,
  initialDepartment,
  initialCategory,
}: DestinationsExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const [department, setDepartment] = useState(initialDepartment);
  const [category, setCategory] = useState(initialCategory);
  const [destinations, setDestinations] = useState<Destination[]>(initialDestinations);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);
  const isFirstRun = useRef(true);

  const filters = useMemo(
    () => ({ q: query.trim(), department, category }),
    [query, department, category],
  );

  const hasFilters = Boolean(filters.q || filters.department || filters.category);

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/destinations${buildQuery(filters)}`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(`La API respondió con estado ${response.status}`);
        }

        const payload = (await response.json()) as DestinationsResponse;
        setDestinations(payload.data);
      } catch (fetchError) {
        if (fetchError instanceof DOMException && fetchError.name === "AbortError") return;
        setError(
          fetchError instanceof Error ? fetchError.message : "No se pudieron cargar los destinos.",
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 280);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [filters, retryToken]);

  useEffect(() => {
    const nextUrl = `${window.location.pathname}${buildQuery(filters)}`;
    window.history.replaceState(null, "", nextUrl);
  }, [filters]);

  const clearFilters = useCallback(() => {
    setQuery("");
    setDepartment("");
    setCategory("");
  }, []);

  const activeCategory = category ? CATEGORIES[category as DestinationCategory] : undefined;

  return (
    <div>
      <div className="rounded-3xl border border-line bg-panel/60 p-4 md:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <label htmlFor="destination-search" className="sr-only">
              Buscar destinos
            </label>
            <input
              id="destination-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca por nombre, pueblo, volcán o etiqueta…"
              className="w-full rounded-full border border-line bg-canvas/80 py-3 pr-11 pl-11 text-sm text-cream placeholder:text-muted/70 focus:border-ember/60 focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Limpiar búsqueda"
                className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted transition hover:bg-line hover:text-cream"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <SlidersHorizontal
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <label htmlFor="destination-department" className="sr-only">
                Filtrar por departamento
              </label>
              <select
                id="destination-department"
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                className="w-full appearance-none rounded-full border border-line bg-canvas/80 py-3 pr-9 pl-11 text-sm text-cream focus:border-ember/60 focus:outline-none sm:w-56"
              >
                <option value="">Todos los departamentos</option>
                {departments.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {hasFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-4 py-3 text-xs font-medium text-muted transition hover:border-ember/50 hover:text-ember"
              >
                <X className="size-3.5" aria-hidden="true" />
                Limpiar filtros
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <button
            type="button"
            onClick={() => setCategory("")}
            aria-pressed={!category}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium transition",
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
                onClick={() => setCategory(active ? "" : key)}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition",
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

      <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-ember uppercase">
            {loading ? "Actualizando" : "Resultados"}
          </p>
          <h2 className="mt-1 font-display text-3xl text-cream">
            {loading
              ? "Buscando destinos…"
              : `${destinations.length} ${destinations.length === 1 ? "destino" : "destinos"}`}
          </h2>
        </div>
        {activeCategory ? (
          <p className="max-w-sm text-right text-xs leading-relaxed text-muted">
            {activeCategory.description}
          </p>
        ) : (
          <p className="max-w-sm text-right text-xs leading-relaxed text-muted">
            Datos curados a mano. Filtra, guarda tus favoritos y consulta el clima de cada lugar.
          </p>
        )}
      </div>

      <div className="mt-6" aria-live="polite" aria-busy={loading}>
        {loading ? <ResultsSkeleton /> : null}

        {!loading && error ? (
          <ErrorState
            title="No pudimos cargar los destinos"
            description={`${error} Revisa tu conexión e intenta de nuevo.`}
            onRetry={() => setRetryToken((token) => token + 1)}
          />
        ) : null}

        {!loading && !error && destinations.length > 0 ? (
          <DestinationGrid destinations={destinations} preloadCount={3} />
        ) : null}

        {!loading && !error && destinations.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No encontramos coincidencias"
            description="Prueba con otro término, cambia el departamento o quita los filtros para ver los 25 destinos."
            action={
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 rounded-full bg-ember px-4 py-2.5 text-sm font-semibold text-canvas transition hover:bg-ember-soft"
              >
                Ver todos los destinos
              </button>
            }
          />
        ) : null}
      </div>
    </div>
  );
}
