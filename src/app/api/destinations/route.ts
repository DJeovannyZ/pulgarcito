import { NextResponse } from "next/server";

import { departments, destinationCategories } from "@/data/destinations";
import { filterDestinations } from "@/lib/destinations";
import type { DestinationCategory } from "@/types/destination";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const q = (searchParams.get("q") ?? "").slice(0, 120).trim();
  const department = (searchParams.get("department") ?? "").trim();
  const category = (searchParams.get("category") ?? "").trim();
  const featuredParam = searchParams.get("featured");

  if (department && !departments.includes(department)) {
    return NextResponse.json(
      { error: "Departamento no válido.", validDepartments: departments },
      { status: 400 },
    );
  }

  if (category && !destinationCategories.includes(category as DestinationCategory)) {
    return NextResponse.json(
      { error: "Categoría no válida.", validCategories: destinationCategories },
      { status: 400 },
    );
  }

  if (featuredParam && featuredParam !== "true" && featuredParam !== "false") {
    return NextResponse.json(
      { error: "El parámetro featured debe ser true o false." },
      { status: 400 },
    );
  }

  const data = filterDestinations({
    q,
    department: department || undefined,
    category: (category || undefined) as DestinationCategory | undefined,
    featured: featuredParam ? featuredParam === "true" : undefined,
  });

  return NextResponse.json(
    {
      data,
      meta: {
        total: data.length,
        filters: {
          q,
          department,
          category,
          featured: featuredParam === "true",
        },
      },
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    },
  );
}
