import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  CircleCheck,
  Clock,
  Compass,
  Gauge,
  MapPin,
  Navigation,
  Route,
} from "lucide-react";

import { DestinationGrid } from "@/components/destinations/destination-grid";
import { FavoriteButton } from "@/components/destinations/favorite-button";
import { ActionLink } from "@/components/ui/action-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { WeatherPanel } from "@/components/weather/weather-panel";
import { destinations } from "@/data/destinations";
import { CATEGORIES, DIFFICULTY_LABELS } from "@/lib/categories";
import { getDestinationBySlug, getRelatedDestinations } from "@/lib/destinations";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { Destination } from "@/types/destination";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    return {
      title: "Destino no encontrado",
    };
  }

  const url = `/destinos/${destination.slug}`;

  return {
    title: destination.name,
    description: destination.summary,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      title: `${destination.name} · ${SITE.name}`,
      description: destination.summary,
      url,
      images: [
        {
          url: destination.image.src,
          width: 1280,
          height: 853,
          alt: destination.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${destination.name} · ${SITE.name}`,
      description: destination.summary,
      images: [destination.image.src],
    },
  };
}

function DestinationDetail({ destination }: { destination: Destination }) {
  const category = CATEGORIES[destination.category];
  const CategoryIcon = category.icon;
  const related = getRelatedDestinations(destination, 3);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination.coordinates.lat},${destination.coordinates.lng}`;
  const osmUrl = `https://www.openstreetmap.org/?mlat=${destination.coordinates.lat}&mlon=${destination.coordinates.lng}#map=13/${destination.coordinates.lat}/${destination.coordinates.lng}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: destination.name,
    description: destination.description,
    image: destination.image.src,
    url: `${SITE.url}/destinos/${destination.slug}`,
    touristType: category.label,
    address: {
      "@type": "PostalAddress",
      addressLocality: destination.municipality,
      addressRegion: destination.department,
      addressCountry: "SV",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: destination.coordinates.lat,
      longitude: destination.coordinates.lng,
    },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="relative min-h-[72svh] overflow-hidden">
        <Image
          src={destination.image.src}
          alt={destination.image.alt}
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/80 via-canvas/30 to-canvas" />
        <div className="absolute inset-0 bg-gradient-to-r from-canvas/80 via-transparent to-transparent" />

        <div className="container-page relative flex min-h-[72svh] flex-col justify-between pt-24 pb-10 md:pt-32">
          <nav
            aria-label="Migas de pan"
            className="flex items-center gap-1.5 text-xs text-cream/70"
          >
            <Link href="/destinos" className="transition hover:text-ember">
              Destinos
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-cream">{destination.name}</span>
          </nav>

          <div className="max-w-3xl">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur",
                category.chip,
              )}
            >
              <CategoryIcon className="size-3.5" aria-hidden="true" />
              {category.singular}
            </span>

            <h1 className="animate-rise text-shadow-hero mt-4 font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.9] tracking-[-0.03em] text-cream">
              {destination.name}
            </h1>
            <p className="animate-rise mt-4 max-w-2xl text-base leading-relaxed text-cream/80 delay-1 md:text-lg">
              {destination.summary}
            </p>

            <div className="animate-rise mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-cream/70 delay-2">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-ember" aria-hidden="true" />
                {destination.municipality}, {destination.department}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5 text-ember" aria-hidden="true" />
                {destination.recommendedDuration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gauge className="size-3.5 text-ember" aria-hidden="true" />
                {DIFFICULTY_LABELS[destination.difficulty]}
              </span>
            </div>

            <div className="animate-rise mt-7 flex flex-wrap items-center gap-3 delay-3">
              <FavoriteButton slug={destination.slug} name={destination.name} variant="full" />
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-4 py-2.5 text-sm font-medium text-cream backdrop-blur transition hover:border-ember/60 hover:text-ember"
              >
                <Navigation className="size-4" aria-hidden="true" />
                Cómo llegar
              </a>
            </div>
          </div>

          <div className="mt-8 flex items-end justify-between gap-4">
            <Link
              href="/destinos"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-cream/60 uppercase transition hover:text-cream"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Volver al catálogo
            </Link>
            <a
              href={destination.image.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden max-w-xs text-right text-[10px] leading-relaxed text-cream/50 transition hover:text-cream/80 sm:block"
            >
              Foto: {destination.image.credit}
            </a>
          </div>
        </div>
      </header>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.55fr_1fr] lg:gap-16 lg:py-20">
        <div>
          <section aria-labelledby="sobre-el-destino">
            <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-ember uppercase">
              <Compass className="size-3.5" aria-hidden="true" />
              Sobre el destino
            </p>
            <h2
              id="sobre-el-destino"
              className="mt-3 font-display text-3xl leading-tight text-cream md:text-4xl"
            >
              Por qué ir a {destination.name}
            </h2>
            <p className="mt-5 text-sm leading-[1.8] text-cream/75 md:text-base">
              {destination.description}
            </p>
          </section>

          <section aria-labelledby="imperdibles" className="mt-12">
            <h2
              id="imperdibles"
              className="font-display text-2xl leading-tight text-cream md:text-3xl"
            >
              Lo que no te puedes perder
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {destination.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-panel/50 p-4"
                >
                  <CircleCheck className="mt-0.5 size-4 shrink-0 text-lagoon" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-cream/80">{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="etiquetas" className="mt-12">
            <h2
              id="etiquetas"
              className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase"
            >
              Etiquetas
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {destination.tags.map((tag) => (
                <li key={tag}>
                  <Link
                    href={`/destinos?q=${encodeURIComponent(tag)}`}
                    className="inline-flex rounded-full border border-line bg-panel/60 px-3 py-1.5 text-xs text-cream/70 transition hover:border-ember/50 hover:text-ember"
                  >
                    #{tag}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-line bg-panel/50 p-5">
              <CalendarDays className="size-5 text-ember" aria-hidden="true" />
              <h2 className="mt-3 text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
                Mejor época
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">{destination.bestTime}</p>
            </div>
            <div className="rounded-3xl border border-line bg-panel/50 p-5">
              <Route className="size-5 text-ember" aria-hidden="true" />
              <h2 className="mt-3 text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
                Duración sugerida
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">
                {destination.recommendedDuration} · Dificultad{" "}
                {DIFFICULTY_LABELS[destination.difficulty].toLowerCase()}
              </p>
            </div>
          </div>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <WeatherPanel
            lat={destination.coordinates.lat}
            lon={destination.coordinates.lng}
            placeName={destination.name}
          />

          <div className="rounded-3xl border border-line bg-panel/70 p-5">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-ember uppercase">
              <MapPin className="size-3.5" aria-hidden="true" />
              Ubicación
            </div>
            <p className="mt-3 font-display text-xl text-cream">
              {destination.municipality}, {destination.department}
            </p>
            <p className="mt-1 font-mono text-xs text-muted">
              {destination.coordinates.lat.toFixed(4)}, {destination.coordinates.lng.toFixed(4)}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between gap-2 rounded-full border border-line bg-canvas/60 px-4 py-2.5 text-xs font-medium text-cream transition hover:border-ember/50 hover:text-ember"
              >
                <span className="inline-flex items-center gap-2">
                  <Navigation className="size-3.5" aria-hidden="true" />
                  Abrir ruta en Google Maps
                </span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={osmUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between gap-2 rounded-full border border-line bg-canvas/60 px-4 py-2.5 text-xs font-medium text-cream transition hover:border-ember/50 hover:text-ember"
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  Ver en OpenStreetMap
                </span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <Link
                href={`/mapa?destino=${destination.slug}`}
                className="inline-flex items-center justify-between gap-2 rounded-full border border-ember/30 bg-ember/10 px-4 py-2.5 text-xs font-medium text-ember transition hover:bg-ember/20"
              >
                <span className="inline-flex items-center gap-2">
                  <Compass className="size-3.5" aria-hidden="true" />
                  Ver en el mapa de Pulgarcito
                </span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <p className="px-1 text-[10px] leading-relaxed text-muted">
            {destination.image.credit} · Imagen vía Wikimedia Commons. Los tiempos y dificultades
            son orientativos y pueden variar según el clima y el operador local.
          </p>
        </aside>
      </div>

      <section className="border-t border-line bg-panel/40">
        <div className="container-page py-16 md:py-20">
          <SectionHeading
            eyebrow="Sigue explorando"
            title="Destinos relacionados"
            description={`Otros lugares que combinan con ${destination.name} por paisaje, región o tipo de viaje.`}
            action={
              <ActionLink href="/destinos" variant="ghost">
                Ver todos
              </ActionLink>
            }
          />
          <DestinationGrid destinations={related} className="mt-8" />
        </div>
      </section>
    </article>
  );
}

export default async function DestinationPage({ params }: { params: Params }) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  return <DestinationDetail destination={destination} />;
}
