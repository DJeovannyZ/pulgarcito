import { NextResponse } from "next/server";

import { getWeather } from "@/lib/weather";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const latParam = searchParams.get("lat");
  const lonParam = searchParams.get("lon");

  if (!latParam || !lonParam) {
    return NextResponse.json(
      { error: "Debes indicar lat y lon como parámetros de consulta." },
      { status: 400 },
    );
  }

  const lat = Number(latParam);
  const lon = Number(lonParam);

  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lon) ||
    lat < -90 ||
    lat > 90 ||
    lon < -180 ||
    lon > 180
  ) {
    return NextResponse.json({ error: "Coordenadas no válidas." }, { status: 400 });
  }

  try {
    const weather = await getWeather(lat, lon);

    return NextResponse.json(weather, {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
      },
    });
  } catch (error) {
    console.error("No se pudo consultar Open-Meteo:", error);

    return NextResponse.json(
      { error: "No se pudo obtener el clima en este momento. Intenta de nuevo." },
      { status: 502 },
    );
  }
}
