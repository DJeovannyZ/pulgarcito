import { NextResponse } from "next/server";

import { destinations } from "@/data/destinations";
import { getDestinationBySlug } from "@/lib/destinations";

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    return NextResponse.json({ error: "Destino no encontrado." }, { status: 404 });
  }

  return NextResponse.json(
    { data: destination },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    },
  );
}
