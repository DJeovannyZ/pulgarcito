import type { Metadata } from "next";
import { Suspense } from "react";

import { DestinationsExplorer } from "@/components/destinations/destinations-explorer";
import { Skeleton } from "@/components/ui/skeleton";
import { departments } from "@/data/destinations";
import { filterDestinations, isDestinationCategory } from "@/lib/destinations";

export const metadata: Metadata = {
  title: "Destinos",
  description:
    "Explora los 25 destinos de Pulgarcito: playas, pueblos, volcanes, arqueología, lagos y naturaleza en El Salvador. Filtra por departamento y categoría.",
  alternates: {
    canonical: "/destinos",
  },
};

function ExplorerFallback() {
  return (
    <div>
      <Skeleton className="h-40 rounded-3xl" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-3xl border border-line bg-panel">
            <Skeleton className="aspect-[4/3] rounded-none" />
            <div className="space-y-3 p-5">
              <Skeleton className="h-3 w-24 rounded-full" />
              <Skeleton className="h-6 w-2/3 rounded-full" />
              <Skeleton className="h-3 w-full rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

async function DestinationsContent({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const query = firstValue(params.q).slice(0, 120);
  const departmentParam = firstValue(params.department);
  const categoryParam = firstValue(params.category);
  const department = departments.includes(departmentParam) ? departmentParam : "";
  const category = isDestinationCategory(categoryParam) ? categoryParam : undefined;

  const initialDestinations = filterDestinations({
    q: query,
    department: department || undefined,
    category,
  });

  return (
    <DestinationsExplorer
      initialDestinations={initialDestinations}
      departments={departments}
      initialQuery={query}
      initialDepartment={department}
      initialCategory={category ?? ""}
    />
  );
}

export default function DestinationsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="container-page pt-28 pb-10 md:pt-36">
      <header className="max-w-3xl">
        <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-ember uppercase">
          <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" />
          Catálogo completo
        </p>
        <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight text-cream md:text-7xl">
          Los 25 lugares
          <br />
          <em className="text-ember-soft">que valen el viaje.</em>
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
          Del golfo de Fonseca a la Ruta de las Flores. Busca por nombre, filtra por departamento o
          elige un tipo de paisaje. Cada ficha incluye clima en vivo, coordenadas y una ruta para
          seguir explorando.
        </p>
      </header>

      <div className="mt-10">
        <Suspense fallback={<ExplorerFallback />}>
          <DestinationsContent searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
