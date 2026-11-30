import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";

import { FavoriteButton } from "@/components/destinations/favorite-button";
import { CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/utils";
import type { Destination } from "@/types/destination";

interface DestinationCardProps {
  destination: Destination;
  preload?: boolean;
  className?: string;
}

export function DestinationCard({ destination, preload, className }: DestinationCardProps) {
  const category = CATEGORIES[destination.category];
  const CategoryIcon = category.icon;

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-ember/40 hover:shadow-[0_28px_70px_-30px_rgba(0,0,0,0.9)]",
        className,
      )}
    >
      <Link
        href={`/destinos/${destination.slug}`}
        className="block rounded-3xl focus-visible:outline-none"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={destination.image.src}
            alt={destination.image.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            preload={preload}
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/25 to-transparent" />
          <span
            className={cn(
              "absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur",
              category.chip,
            )}
          >
            <CategoryIcon className="size-3.5" aria-hidden="true" />
            {category.singular}
          </span>
        </div>

        <div className="p-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] tracking-[0.16em] text-muted uppercase">
            <MapPin className="size-3.5 text-ember" aria-hidden="true" />
            <span>{destination.department}</span>
            <span className="text-line">/</span>
            <span className="text-[10px] tracking-normal text-muted/80 normal-case">
              {destination.municipality}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl leading-tight text-cream transition group-hover:text-ember-soft">
            {destination.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {destination.summary}
          </p>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden="true" />
              {destination.recommendedDuration}
            </span>
            <span className="inline-flex items-center gap-1.5 text-cream/80 transition group-hover:text-ember">
              Ver ficha
              <ArrowUpRight
                className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>

      <FavoriteButton
        slug={destination.slug}
        name={destination.name}
        className="absolute top-3 right-3"
      />
    </article>
  );
}
