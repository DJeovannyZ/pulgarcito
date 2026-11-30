"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export function ErrorState({
  title = "Algo salió mal",
  description = "No pudimos cargar esta información. Revisa tu conexión e intenta de nuevo.",
  onRetry,
  retryLabel = "Reintentar",
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-3xl border border-red-400/20 bg-red-400/5 px-6 py-14 text-center",
        className,
      )}
    >
      <span className="grid size-14 place-items-center rounded-full border border-red-400/30 bg-red-400/10 text-red-300">
        <TriangleAlert className="size-6" aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-display text-2xl text-cream">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{description}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2.5 text-sm font-medium text-cream transition hover:border-ember/50 hover:text-ember"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          {retryLabel}
        </button>
      ) : null}
    </div>
  );
}
