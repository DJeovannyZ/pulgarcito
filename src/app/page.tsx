import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Compass, Heart, MapPin, Sparkles } from "lucide-react";

import { DestinationGrid } from "@/components/destinations/destination-grid";
import { ActionLink } from "@/components/ui/action-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { destinations } from "@/data/destinations";
import { CATEGORIES, CATEGORY_ORDER } from "@/lib/categories";
import {
  getDestinationBySlug,
  getDestinationStats,
  getFeaturedDestinations,
} from "@/lib/destinations";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const hero = getDestinationBySlug("el-tunco") ?? destinations[0];
  const featured = getFeaturedDestinations(6);
  const stats = getDestinationStats();
  const route = destinations.filter((destination) =>
    destination.tags.includes("ruta de las flores"),
  );

  return (
    <>
      <section className="relative min-h-[92svh] overflow-hidden">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/70 via-canvas/35 to-canvas" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(232,98,44,0.18),transparent_55%)]" />

        <div className="container-page relative flex min-h-[92svh] flex-col justify-end pt-32 pb-10">
          <div className="max-w-4xl">
            <p className="animate-rise flex items-center gap-2 text-[11px] font-semibold tracking-[0.28em] text-cream/80 uppercase">
              <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" />
              Guía independiente · El Salvador
            </p>
            <h1 className="animate-rise text-shadow-hero mt-5 font-display text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.88] tracking-[-0.035em] text-cream delay-1">
              El Salvador,
              <br />
              <em className="text-ember-soft">en corto.</em>
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-cream/80 delay-2 md:text-lg">
              Veinticinco destinos entre volcanes, playas de arena negra y pueblos de café. Una guía
              para recorrer el país más pequeño de Centroamérica sin perderte lo esencial.
            </p>

            <div className="animate-rise mt-8 flex flex-wrap items-center gap-3 delay-3">
              <ActionLink href="/destinos">Explorar destinos</ActionLink>
              <ActionLink href="/mapa" variant="secondary">
                Ver el mapa
              </ActionLink>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 border-t border-cream/15 pt-5 md:mt-16 md:max-w-2xl">
            {[
              { value: stats.destinations, label: "destinos" },
              { value: stats.departments, label: "departamentos" },
              { value: stats.categories, label: "categorías" },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-display text-2xl text-cream md:text-3xl">{item.value}</p>
                <p className="mt-0.5 text-[10px] tracking-[0.2em] text-cream/60 uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 text-[10px] text-cream/50">
            <Link
              href="#destacados"
              className="inline-flex items-center gap-2 transition hover:text-cream"
            >
              <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" />
              Desliza para explorar
            </Link>
            <a
              href={hero.image.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden text-right transition hover:text-cream/80 sm:block"
            >
              {hero.image.credit}
            </a>
          </div>
        </div>
      </section>

      <section id="destacados" className="container-page py-20 md:py-28">
        <SectionHeading
          eyebrow="Selección editorial"
          title="Seis lugares para empezar"
          description="Una mezcla de costa, historia y montaña. Si es tu primera vez en El Salvador, empieza por aquí."
          action={
            <ActionLink href="/destinos" variant="ghost">
              Ver los {stats.destinations} destinos
            </ActionLink>
          }
        />
        <DestinationGrid destinations={featured} preloadCount={3} className="mt-10" />
      </section>

      <section className="border-y border-line bg-panel/40 py-20 md:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Por tipo de viaje"
            title="¿Qué te provoca hoy?"
            description="Filtra por paisaje y encuentra tu próxima escapada. Todo el país cabe en una ruta corta."
          />
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            {CATEGORY_ORDER.map((key) => {
              const category = CATEGORIES[key];
              const Icon = category.icon;
              const count = destinations.filter(
                (destination) => destination.category === key,
              ).length;

              return (
                <Link
                  key={key}
                  href={`/destinos?category=${key}`}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border border-line bg-canvas/60 p-5 transition hover:-translate-y-1 hover:border-ember/40",
                  )}
                >
                  <div
                    className={cn(
                      "absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent opacity-0 transition group-hover:opacity-100",
                      category.glow,
                    )}
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <span
                      className={cn(
                        "grid size-10 place-items-center rounded-full border border-line bg-panel",
                        category.text,
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-display text-lg text-cream">{category.label}</p>
                    <p className="mt-1 text-xs text-muted">
                      {count} {count === 1 ? "destino" : "destinos"}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.18em] text-muted uppercase transition group-hover:text-ember">
                      Explorar
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line">
              <Image
                src={route[0]?.image.src ?? hero.image.src}
                alt={route[0]?.image.alt ?? hero.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-canvas/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-2xl border border-cream/15 bg-canvas/70 px-4 py-3 backdrop-blur">
                <p className="text-[10px] tracking-[0.2em] text-cream/60 uppercase">La ruta</p>
                <p className="font-display text-xl text-cream">4 pueblos · 1 día</p>
              </div>
            </div>
            <div className="absolute -top-5 -right-3 hidden rotate-3 rounded-full border border-ember/30 bg-ember/10 px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-ember uppercase backdrop-blur md:block">
              Occidente
            </div>
          </div>

          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-ember uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Clásico salvadoreño
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.02] tracking-tight text-cream md:text-5xl">
              La Ruta de las Flores
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
              Café de altura, murales, cascadas y mercados nocturnos en cuatro pueblos del
              occidente. Es la ruta más querida del país y la forma más fácil de entender su
              geografía: montañas frescas, calles empedradas y gente que vive del grano.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {route.map((destination) => (
                <li key={destination.slug}>
                  <Link
                    href={`/destinos/${destination.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-3 py-1.5 text-xs text-cream/80 transition hover:border-ember/50 hover:text-ember"
                  >
                    <MapPin className="size-3" aria-hidden="true" />
                    {destination.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink href="/destinos?q=Ruta%20de%20las%20Flores">
                Ver la ruta completa
              </ActionLink>
              <ActionLink href="/mapa" variant="secondary">
                Ubicarla en el mapa
              </ActionLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-panel/40 py-20 md:py-24">
        <div className="container-page grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-ember uppercase">
              <Compass className="size-3.5" aria-hidden="true" />
              Cómo usar la guía
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.02] tracking-tight text-cream">
              Explora, guarda y recorre.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Compass,
                title: "Explora",
                text: "Filtra por departamento, categoría o palabra clave.",
              },
              {
                icon: Heart,
                title: "Guarda",
                text: "Tu lista se queda en el navegador, sin cuentas.",
              },
              {
                icon: MapPin,
                title: "Recorre",
                text: "Consulta el clima y ubica cada destino en el mapa.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-line bg-canvas/60 p-5">
                  <Icon className="size-5 text-ember" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl text-cream">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-panel px-6 py-14 md:px-14 md:py-20">
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(232,98,44,0.22),transparent_55%)]"
            aria-hidden="true"
          />
          <div className="relative max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-ember uppercase">
              El Pulgarcito de América
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.02] tracking-tight text-cream md:text-6xl">
              Le dicen pequeño.
              <br />
              <em className="text-ember-soft">Nosotros preferimos llamarlo por su nombre.</em>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted md:text-base">
              El Salvador cabe en un puñado de kilómetros, pero tiene volcanes, arrecifes, ciudades
              mayas y pueblos que parecen detenidos en el tiempo. Esta guía reúne una parte de ese
              mapa para que la próxima escapada no dependa de la suerte.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink href="/destinos">Empezar a explorar</ActionLink>
              <ActionLink href="/acerca" variant="secondary">
                Sobre Pulgarcito
              </ActionLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
