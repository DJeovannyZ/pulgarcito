"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";

import { CATEGORIES } from "@/lib/categories";
import type { Destination } from "@/types/destination";

interface MapViewProps {
  destinations: Destination[];
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
}

function FlyToDestination({ destination }: { destination: Destination | null }) {
  const map = useMap();

  useEffect(() => {
    if (!destination) return;
    map.flyTo([destination.coordinates.lat, destination.coordinates.lng], 11, {
      duration: 1.1,
    });
  }, [destination, map]);

  return null;
}

export default function MapView({ destinations, selectedSlug, onSelect }: MapViewProps) {
  const icons = useMemo(() => {
    return Object.fromEntries(
      Object.keys(CATEGORIES).map((category) => [
        category,
        L.divIcon({
          className: `pulgarcito-marker marker-${category}`,
          html: "<span></span>",
          iconSize: [18, 18],
          iconAnchor: [9, 9],
          popupAnchor: [0, -12],
        }),
      ]),
    ) as Record<Destination["category"], L.DivIcon>;
  }, []);

  const selected = destinations.find((item) => item.slug === selectedSlug) ?? null;

  return (
    <MapContainer
      center={[13.72, -88.92]}
      zoom={8}
      minZoom={7}
      scrollWheelZoom
      className="h-full w-full"
      aria-label="Mapa interactivo de destinos de El Salvador"
    >
      <TileLayer
        attribution='Tiles &copy; <a href="https://www.esri.com/">Esri</a> — Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
        url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
        maxZoom={16}
      />
      <TileLayer
        url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}"
        maxZoom={16}
      />

      <FlyToDestination destination={selected} />

      {destinations.map((destination) => (
        <Marker
          key={destination.slug}
          position={[destination.coordinates.lat, destination.coordinates.lng]}
          icon={icons[destination.category]}
          eventHandlers={{ click: () => onSelect(destination.slug) }}
        >
          <Popup>
            <div className="p-4">
              <p className="text-[10px] tracking-[0.16em] text-muted uppercase">
                {destination.department}
              </p>
              <p className="mt-1 font-display text-lg leading-tight text-cream">
                {destination.name}
              </p>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                {destination.summary}
              </p>
              <Link
                href={`/destinos/${destination.slug}`}
                className="mt-3 inline-flex rounded-full bg-ember px-3 py-1.5 text-[11px] font-semibold text-canvas transition hover:bg-ember-soft"
              >
                Ver ficha completa
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
