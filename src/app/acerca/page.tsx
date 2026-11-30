import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Database,
  Heart,
  Map,
  Mountain,
  Palette,
  Sparkles,
} from "lucide-react";

import { ActionLink } from "@/components/ui/action-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { destinations } from "@/data/destinations";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Acerca",
  description:
    "Cómo se hizo Pulgarcito: una guía editorial de El Salvador construida con Next.js 16, datos curados, Open-Meteo, Wikimedia Commons y OpenStreetMap.",
  alternates: {
    canonical: "/acerca",
  },
};

const stack = [
  {
    icon: Code2,
    title: "Next.js 16",
    text: "App Router, Server Components, Route Handlers y Cache Components. TypeScript estricto de punta a punta.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    text: "Sistema de diseño oscuro con tipografía editorial, tokens de color y componentes reutilizables.",
  },
  {
    icon: Map,
    title: "Leaflet + OSM",
    text: "Mapa interactivo con teselas oscuras de Esri sobre datos de OpenStreetMap, cargado solo en el cliente.",
  },
  {
    icon: Database,
    title: "Datos curados",
    text: "25 destinos reales con descripciones, coordenadas, categorías y créditos de imagen verificados.",
  },
];

const sources = [
  {
    name: "Open-Meteo",
    href: "https://open-meteo.com/",
    text: "Clima actual y pronóstico de cuatro días. API abierta, sin clave y con atribución requerida.",
  },
  {
    name: "Wikimedia Commons",
    href: "https://commons.wikimedia.org/",
    text: "Fotografías de los destinos, usadas bajo sus licencias Creative Commons o de dominio público.",
  },
  {
    name: "OpenStreetMap",
    href: "https://www.openstreetmap.org/",
    text: "Datos geográficos abiertos bajo la Open Database License (ODbL).",
  },
  {
    name: "Esri",
    href: "https://www.esri.com/",
    text: "Teselas del mapa base oscuro y de etiquetas, con atribución a Esri y OpenStreetMap.",
  },
];

export default function AboutPage() {
  const credits = destinations.map((destination) => ({
    name: destination.name,
    credit: destination.image.credit,
    url: destination.image.sourceUrl,
  }));

  return (
    <div>
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_10%,rgba(232,98,44,0.18),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="container-page relative pt-28 pb-16 md:pt-36 md:pb-24">
          <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-ember uppercase">
            <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" />
            Acerca del proyecto
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.92] tracking-tight text-cream md:text-8xl">
            El país más pequeño,
            <br />
            <em className="text-ember-soft">contado sin prisa.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
            Pulgarcito es una guía editorial e independiente de El Salvador. Nació como un proyecto
            académico de Vibe Coding con una idea simple: reunir en un solo lugar los destinos que
            valen la pena, con información útil y sin ruido.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ActionLink href="/destinos">Explorar destinos</ActionLink>
            <ActionLink href={SITE.github} variant="secondary">
              Ver el repositorio
            </ActionLink>
          </div>
        </div>
      </section>

      <section className="container-page py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-ember uppercase">
              <Mountain className="size-3.5" aria-hidden="true" />
              El nombre
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-cream">
              ¿Por qué Pulgarcito?
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-[1.8] text-cream/75 md:text-base">
            <p>
              A El Salvador se le conoce como <em>el Pulgarcito de América</em> por su tamaño: es el
              país más pequeño de Centroamérica y el más densamente poblado. La imagen del pulgar
              sirve como brújula: un territorio que cabe en la palma de la mano, pero que guarda
              volcanes, arrecifes, ciudades mayas y pueblos de montaña.
            </p>
            <p>
              La guía adopta ese apodo sin folclor. La intención es tratar al país como lo que es:
              un destino editorial serio, con una geografía diversa y una cultura que merece algo
              más que una escala de fin de semana.
            </p>
            <p>
              Los textos son una síntesis editorial de información pública. Las coordenadas, tiempos
              y recomendaciones son orientativos: antes de viajar, confirma horarios, accesos y
              condiciones con operadores locales.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-panel/40">
        <div className="container-page py-16 md:py-24">
          <SectionHeading
            eyebrow="Bajo el capó"
            title="Cómo está construido"
            description="Una aplicación moderna, sin base de datos y sin claves privadas: todo el contenido vive en el repositorio y las APIs son abiertas."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-3xl border border-line bg-canvas/60 p-5">
                  <Icon className="size-5 text-ember" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl text-cream">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{item.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-line bg-canvas/60 p-5">
              <p className="text-[10px] tracking-[0.18em] text-muted uppercase">Rutas</p>
              <p className="mt-1 font-display text-3xl text-cream">6</p>
              <p className="mt-1 text-xs text-muted">
                Inicio, destinos, ficha, mapa, favoritos y acerca.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-canvas/60 p-5">
              <p className="text-[10px] tracking-[0.18em] text-muted uppercase">Route Handlers</p>
              <p className="mt-1 font-display text-3xl text-cream">3</p>
              <p className="mt-1 text-xs text-muted">Destinos, ficha individual y clima en vivo.</p>
            </div>
            <div className="rounded-2xl border border-line bg-canvas/60 p-5">
              <p className="text-[10px] tracking-[0.18em] text-muted uppercase">Claves privadas</p>
              <p className="mt-1 font-display text-3xl text-cream">0</p>
              <p className="mt-1 text-xs text-muted">
                Solo APIs abiertas y variables públicas documentadas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16 md:py-24">
        <SectionHeading
          eyebrow="Transparencia"
          title="Fuentes y licencias"
          description="Pulgarcito no sería posible sin datos y fotografías abiertas. Estas son las fuentes que usa la aplicación."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {sources.map((source) => (
            <a
              key={source.name}
              href={source.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-3xl border border-line bg-panel/50 p-5 transition hover:border-ember/40"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl text-cream group-hover:text-ember">
                  {source.name}
                </h3>
                <ArrowUpRight
                  className="size-4 text-muted transition group-hover:text-ember"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">{source.text}</p>
            </a>
          ))}
        </div>

        <details className="mt-6 rounded-3xl border border-line bg-panel/40 p-5">
          <summary className="cursor-pointer text-sm font-medium text-cream">
            Créditos fotográficos ({credits.length})
          </summary>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {credits.map((credit) => (
              <li key={credit.name} className="text-xs leading-relaxed text-muted">
                <span className="text-cream/80">{credit.name}</span>
                {" · "}
                <a
                  href={credit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-line underline-offset-2 transition hover:text-ember"
                >
                  {credit.credit}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </section>

      <section className="container-page pb-20 md:pb-28">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-panel px-6 py-12 md:px-14 md:py-16">
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,rgba(47,184,166,0.14),transparent_55%)]"
            aria-hidden="true"
          />
          <div className="relative grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-lagoon uppercase">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Vibe Coding
              </p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-cream md:text-5xl">
                Hecho con IA, criterio y muchas iteraciones.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                El proyecto se construyó conversando con un agente de código: prompts, decisiones,
                errores y correcciones están documentados en la bitácora para que el proceso sea tan
                visible como el resultado.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={`${SITE.github}/blob/main/VIBE_CODING.md`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between gap-2 rounded-full border border-line bg-canvas/60 px-4 py-3 text-sm font-medium text-cream transition hover:border-ember/50 hover:text-ember"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="size-4" aria-hidden="true" />
                  Leer VIBE_CODING.md
                </span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <Link
                href="/favoritos"
                className="inline-flex items-center justify-between gap-2 rounded-full border border-line bg-canvas/60 px-4 py-3 text-sm font-medium text-cream transition hover:border-ember/50 hover:text-ember"
              >
                <span className="inline-flex items-center gap-2">
                  <Heart className="size-4" aria-hidden="true" />
                  Armar mi lista
                </span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
