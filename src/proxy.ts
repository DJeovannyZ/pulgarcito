import { NextResponse, type NextRequest } from "next/server";

import { destinations } from "@/data/destinations";

const destinationSlugs = new Set(destinations.map((destination) => destination.slug));

export function proxy(request: NextRequest) {
  const match = request.nextUrl.pathname.match(/^\/destinos\/([^/]+)\/?$/);

  if (match) {
    let slug = match[1];
    try {
      slug = decodeURIComponent(slug);
    } catch {
      // Si el slug no se puede decodificar, se trata como inexistente.
    }

    if (!destinationSlugs.has(slug)) {
      return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/destinos/:slug*",
};
