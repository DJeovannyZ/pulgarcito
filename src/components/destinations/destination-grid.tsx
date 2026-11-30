import { DestinationCard } from "@/components/destinations/destination-card";
import { cn } from "@/lib/utils";
import type { Destination } from "@/types/destination";

interface DestinationGridProps {
  destinations: Destination[];
  preloadCount?: number;
  className?: string;
}

export function DestinationGrid({
  destinations,
  preloadCount = 0,
  className,
}: DestinationGridProps) {
  return (
    <div className={cn("grid gap-5 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {destinations.map((destination, index) => (
        <DestinationCard
          key={destination.slug}
          destination={destination}
          preload={index < preloadCount}
        />
      ))}
    </div>
  );
}
