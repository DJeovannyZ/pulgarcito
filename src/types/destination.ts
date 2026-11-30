export type DestinationCategory =
  "playa" | "pueblo" | "arqueologia" | "volcan" | "naturaleza" | "lago";

export type Difficulty = "facil" | "moderada" | "exigente";

export interface DestinationImage {
  src: string;
  alt: string;
  credit: string;
  sourceUrl: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Destination {
  slug: string;
  name: string;
  department: string;
  municipality: string;
  category: DestinationCategory;
  summary: string;
  description: string;
  highlights: string[];
  image: DestinationImage;
  coordinates: Coordinates;
  bestTime: string;
  recommendedDuration: string;
  difficulty: Difficulty;
  featured: boolean;
  tags: string[];
}

export interface DestinationFilters {
  q?: string;
  department?: string;
  category?: DestinationCategory;
  featured?: boolean;
}

export interface DestinationsResponse {
  data: Destination[];
  meta: {
    total: number;
    filters: {
      q: string;
      department: string;
      category: string;
      featured: boolean;
    };
  };
}
