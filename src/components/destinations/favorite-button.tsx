"use client";

import { Heart } from "lucide-react";

import { useFavorites } from "@/components/favorites/favorites-provider";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  slug: string;
  name: string;
  variant?: "icon" | "full";
  className?: string;
}

export function FavoriteButton({ slug, name, variant = "icon", className }: FavoriteButtonProps) {
  const { hydrated, isFavorite, toggleFavorite } = useFavorites();
  const active = hydrated && isFavorite(slug);

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(slug);
      }}
      disabled={!hydrated}
      aria-pressed={active}
      aria-label={active ? `Quitar ${name} de favoritos` : `Guardar ${name} en favoritos`}
      title={active ? "Quitar de favoritos" : "Guardar en favoritos"}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition disabled:cursor-wait disabled:opacity-60",
        variant === "icon" &&
          "size-10 rounded-full border border-white/20 bg-black/40 text-cream backdrop-blur hover:border-ember/50 hover:bg-black/60 hover:text-ember",
        variant === "full" &&
          "rounded-full border border-line bg-panel px-4 py-2.5 text-sm font-medium text-cream hover:border-ember/50 hover:text-ember",
        active && variant === "icon" && "border-ember/50 bg-ember/20 text-ember hover:bg-ember/30",
        active && variant === "full" && "border-ember/50 bg-ember/10 text-ember hover:bg-ember/15",
        className,
      )}
    >
      <Heart className={cn("size-4", active && "fill-current")} aria-hidden="true" />
      {variant === "full" ? <span>{active ? "Guardado" : "Guardar"}</span> : null}
    </button>
  );
}
