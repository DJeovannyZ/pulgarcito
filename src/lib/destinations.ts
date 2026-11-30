import { destinations } from "@/data/destinations";
import type { Destination, DestinationCategory, DestinationFilters } from "@/types/destination";

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function getAllDestinations(): Destination[] {
  return destinations;
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((destination) => destination.slug === slug);
}

export function getFeaturedDestinations(limit = 6): Destination[] {
  return destinations.filter((destination) => destination.featured).slice(0, limit);
}

export function filterDestinations(filters: DestinationFilters): Destination[] {
  const query = normalizeText(filters.q ?? "");

  return destinations.filter((destination) => {
    if (filters.department && destination.department !== filters.department) {
      return false;
    }

    if (filters.category && destination.category !== filters.category) {
      return false;
    }

    if (filters.featured !== undefined && destination.featured !== filters.featured) {
      return false;
    }

    if (query) {
      const haystack = normalizeText(
        [
          destination.name,
          destination.department,
          destination.municipality,
          destination.summary,
          destination.description,
          ...destination.tags,
        ].join(" "),
      );

      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  });
}

export function getRelatedDestinations(destination: Destination, limit = 3): Destination[] {
  return destinations
    .filter((candidate) => candidate.slug !== destination.slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === destination.category) score += 3;
      if (candidate.department === destination.department) score += 2;
      if (candidate.featured) score += 1;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

export function getDestinationStats() {
  const categories = new Set<DestinationCategory>();
  const departments = new Set<string>();

  for (const destination of destinations) {
    categories.add(destination.category);
    departments.add(destination.department);
  }

  return {
    destinations: destinations.length,
    departments: departments.size,
    categories: categories.size,
  };
}

export function isDestinationCategory(value: string): value is DestinationCategory {
  return destinations.some((destination) => destination.category === value);
}
