"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, TriangleAlert } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Error en la interfaz de Pulgarcito:", error);
  }, [error]);

  return (
    <div className="container-page grid min-h-[80svh] place-items-center pt-24 pb-16">
      <div className="max-w-xl text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full border border-red-400/30 bg-red-400/10 text-red-300">
          <TriangleAlert className="size-7" aria-hidden="true" />
        </span>
        <p className="mt-6 text-[11px] font-semibold tracking-[0.24em] text-ember uppercase">
          Error inesperado
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-cream md:text-5xl">
          Algo se salió de la ruta.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          No pudimos terminar de cargar esta página. Puede ser un problema temporal de red o de la
          API de clima. Intenta de nuevo; si persiste, vuelve al inicio.
        </p>
        {error.digest ? (
          <p className="mt-3 font-mono text-[10px] text-muted/70">Referencia: {error.digest}</p>
        ) : null}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-ember px-5 py-3 text-sm font-semibold text-canvas transition hover:bg-ember-soft"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Reintentar
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-3 text-sm font-medium text-cream transition hover:border-ember/50 hover:text-ember"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
