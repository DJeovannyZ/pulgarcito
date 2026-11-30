import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container-page pt-28 pb-10 md:pt-36" aria-busy="true">
      <div className="max-w-3xl space-y-4">
        <Skeleton className="h-3 w-32 rounded-full" />
        <Skeleton className="h-16 w-full max-w-2xl rounded-2xl" />
        <Skeleton className="h-16 w-3/4 max-w-xl rounded-2xl" />
        <Skeleton className="h-4 w-full max-w-xl rounded-full" />
        <Skeleton className="h-4 w-5/6 max-w-lg rounded-full" />
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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

      <p className="sr-only">Cargando contenido de Pulgarcito…</p>
    </div>
  );
}
