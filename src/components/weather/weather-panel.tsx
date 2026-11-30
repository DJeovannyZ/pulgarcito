"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Droplet,
  Loader2,
  Moon,
  RotateCcw,
  Sun,
  Thermometer,
  TriangleAlert,
  Wind,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { weatherIconKey, type WeatherIconKey } from "@/lib/weather-codes";
import type { WeatherResponse } from "@/types/weather";

const WEATHER_ICONS: Record<WeatherIconKey, LucideIcon> = {
  sun: Sun,
  moon: Moon,
  partly: CloudSun,
  cloud: Cloud,
  rain: CloudRain,
  storm: CloudLightning,
  snow: CloudSnow,
  fog: CloudFog,
};

interface WeatherPanelProps {
  lat: number;
  lon: number;
  placeName: string;
}

function formatDay(date: string): string {
  const parsed = new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat("es-SV", {
    weekday: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function WeatherPanel({ lat, lon, placeName }: WeatherPanelProps) {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({ lat: String(lat), lon: String(lon) });
        const response = await fetch(`/api/weather?${params.toString()}`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          const payload = (await response.json().catch(() => null)) as { error?: string } | null;
          throw new Error(payload?.error ?? `La API respondió con estado ${response.status}`);
        }

        setWeather((await response.json()) as WeatherResponse);
      } catch (fetchError) {
        if (fetchError instanceof DOMException && fetchError.name === "AbortError") return;
        setError(fetchError instanceof Error ? fetchError.message : "No se pudo cargar el clima.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void load();

    return () => controller.abort();
  }, [lat, lon, retryToken]);

  const retry = useCallback(() => setRetryToken((token) => token + 1), []);

  if (loading) {
    return (
      <div className="rounded-3xl border border-line bg-panel/70 p-5" aria-busy="true">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-24 rounded-full" />
          <Loader2 className="size-4 animate-spin text-muted" aria-hidden="true" />
        </div>
        <div className="mt-5 flex items-center gap-4">
          <Skeleton className="size-14 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-9 w-24 rounded-full" />
            <Skeleton className="h-3 w-32 rounded-full" />
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-14 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="mt-4 h-16 rounded-2xl" />
        <p className="sr-only">Cargando el clima de {placeName}…</p>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="rounded-3xl border border-red-400/20 bg-red-400/5 p-5" role="alert">
        <div className="flex items-center gap-2 text-red-300">
          <TriangleAlert className="size-4" aria-hidden="true" />
          <p className="text-xs font-semibold tracking-[0.18em] uppercase">Clima no disponible</p>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {error ?? "No pudimos obtener el clima de este destino."}
        </p>
        <button
          type="button"
          onClick={retry}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-xs font-medium text-cream transition hover:border-ember/50 hover:text-ember"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reintentar
        </button>
      </div>
    );
  }

  const { current, daily, updatedAt, timezone } = weather;
  const CurrentIcon = WEATHER_ICONS[weatherIconKey(current.weatherCode, current.isDay)];
  const updatedLabel = new Intl.DateTimeFormat("es-SV", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: timezone || "America/El_Salvador",
  }).format(new Date(updatedAt));

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-panel/70">
      <div className="border-b border-line px-5 pt-5 pb-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-ember uppercase">
            Clima ahora
          </p>
          <span className="text-[10px] text-muted">Actualizado {updatedLabel}</span>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <span className="grid size-16 shrink-0 place-items-center rounded-full border border-line bg-canvas/60 text-gold">
            <CurrentIcon className="size-8" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-5xl leading-none text-cream">{current.temperature}°</p>
            <p className="mt-1.5 text-sm text-cream/80">{current.description}</p>
            <p className="text-xs text-muted">Sensación de {current.apparentTemperature}°</p>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl border border-line bg-canvas/50 px-2 py-2.5">
            <dt className="flex items-center justify-center gap-1 text-[10px] tracking-[0.14em] text-muted uppercase">
              <Thermometer className="size-3" aria-hidden="true" />
              Sensación
            </dt>
            <dd className="mt-1 text-sm font-semibold text-cream">
              {current.apparentTemperature}°
            </dd>
          </div>
          <div className="rounded-2xl border border-line bg-canvas/50 px-2 py-2.5">
            <dt className="flex items-center justify-center gap-1 text-[10px] tracking-[0.14em] text-muted uppercase">
              <Droplet className="size-3" aria-hidden="true" />
              Humedad
            </dt>
            <dd className="mt-1 text-sm font-semibold text-cream">{current.humidity}%</dd>
          </div>
          <div className="rounded-2xl border border-line bg-canvas/50 px-2 py-2.5">
            <dt className="flex items-center justify-center gap-1 text-[10px] tracking-[0.14em] text-muted uppercase">
              <Wind className="size-3" aria-hidden="true" />
              Viento
            </dt>
            <dd className="mt-1 text-sm font-semibold text-cream">{current.windSpeed} km/h</dd>
          </div>
        </dl>
      </div>

      <div className="px-5 py-4">
        <p className="text-[10px] tracking-[0.18em] text-muted uppercase">Próximos días</p>
        <ul className="mt-3 space-y-2">
          {daily.slice(0, 4).map((day) => {
            const DayIcon = WEATHER_ICONS[weatherIconKey(day.weatherCode)];
            return (
              <li
                key={day.date}
                className="flex items-center justify-between gap-3 rounded-xl border border-transparent px-1 py-1.5 text-sm transition hover:border-line hover:bg-canvas/40"
              >
                <span className="w-16 text-xs text-muted capitalize">{formatDay(day.date)}</span>
                <DayIcon className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="flex-1 truncate text-xs text-cream/70">{day.description}</span>
                <span className="text-xs text-cream">
                  <span className="font-semibold">{day.max}°</span>
                  <span className="ml-1.5 text-muted">{day.min}°</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="border-t border-line px-5 py-2.5 text-[10px] text-muted">
        Datos de{" "}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noreferrer"
          className="text-cream/70 underline decoration-line underline-offset-2 transition hover:text-ember"
        >
          Open-Meteo
        </a>{" "}
        · Zona horaria {timezone}
      </p>
    </div>
  );
}
