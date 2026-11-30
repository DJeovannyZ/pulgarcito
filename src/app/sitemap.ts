import type { MetadataRoute } from "next";

import { destinations } from "@/data/destinations";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/destinos", "/mapa", "/acerca"].map((route) => ({
    url: `${SITE.url}${route}`,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/destinos" ? 0.9 : 0.7,
  }));

  const destinationRoutes = destinations.map((destination) => ({
    url: `${SITE.url}/destinos/${destination.slug}`,
    changeFrequency: "monthly" as const,
    priority: destination.featured ? 0.8 : 0.6,
  }));

  return [...staticRoutes, ...destinationRoutes];
}
