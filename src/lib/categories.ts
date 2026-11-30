import { Church, Droplets, Landmark, Mountain, Trees, Waves, type LucideIcon } from "lucide-react";

import type { DestinationCategory } from "@/types/destination";

export interface CategoryMeta {
  label: string;
  singular: string;
  description: string;
  icon: LucideIcon;
  text: string;
  dot: string;
  chip: string;
  glow: string;
}

export const CATEGORY_ORDER: DestinationCategory[] = [
  "playa",
  "pueblo",
  "arqueologia",
  "volcan",
  "naturaleza",
  "lago",
];

export const CATEGORIES: Record<DestinationCategory, CategoryMeta> = {
  playa: {
    label: "Playas",
    singular: "Playa",
    description: "Olas del Pacífico, arena negra y atardeceres de surf.",
    icon: Waves,
    text: "text-sky-300",
    dot: "bg-sky-400",
    chip: "border-sky-400/30 bg-sky-400/10 text-sky-200",
    glow: "from-sky-400/20",
  },
  pueblo: {
    label: "Pueblos",
    singular: "Pueblo",
    description: "Calles empedradas, arte, café y mercados con historia.",
    icon: Church,
    text: "text-amber-300",
    dot: "bg-amber-400",
    chip: "border-amber-400/30 bg-amber-400/10 text-amber-200",
    glow: "from-amber-400/20",
  },
  arqueologia: {
    label: "Arqueología",
    singular: "Arqueología",
    description: "Ciudades mayas y sitios que guardan siglos de memoria.",
    icon: Landmark,
    text: "text-orange-300",
    dot: "bg-orange-400",
    chip: "border-orange-400/30 bg-orange-400/10 text-orange-200",
    glow: "from-orange-400/20",
  },
  volcan: {
    label: "Volcanes",
    singular: "Volcán",
    description: "Crateres, miradores y caminatas sobre fuego dormido.",
    icon: Mountain,
    text: "text-rose-300",
    dot: "bg-rose-400",
    chip: "border-rose-400/30 bg-rose-400/10 text-rose-200",
    glow: "from-rose-400/20",
  },
  naturaleza: {
    label: "Naturaleza",
    singular: "Naturaleza",
    description: "Bosques nubosos, manglares y biodiversidad.",
    icon: Trees,
    text: "text-emerald-300",
    dot: "bg-emerald-400",
    chip: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
    glow: "from-emerald-400/20",
  },
  lago: {
    label: "Lagos",
    singular: "Lago",
    description: "Aguas de caldera y paisajes que invitan a quedarse.",
    icon: Droplets,
    text: "text-cyan-300",
    dot: "bg-cyan-400",
    chip: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
    glow: "from-cyan-400/20",
  },
};

export const DIFFICULTY_LABELS = {
  facil: "Fácil",
  moderada: "Moderada",
  exigente: "Exigente",
} as const;
