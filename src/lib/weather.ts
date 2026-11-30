import { cacheLife } from "next/cache";

import { describeWeather } from "@/lib/weather-codes";
import type { WeatherDay, WeatherResponse } from "@/types/weather";

const OPEN_METEO_BASE = process.env.OPEN_METEO_API_BASE ?? "https://api.open-meteo.com/v1";

interface OpenMeteoResponse {
  timezone: string;
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
    is_day: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}

export async function getWeather(lat: number, lon: number): Promise<WeatherResponse> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 1800, expire: 3600 });

  const params = new URLSearchParams({
    latitude: lat.toFixed(4),
    longitude: lon.toFixed(4),
    current:
      "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: "4",
  });

  const response = await fetch(`${OPEN_METEO_BASE}/forecast?${params.toString()}`, {
    headers: {
      "User-Agent": "Pulgarcito/1.0 (proyecto academico)",
    },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Open-Meteo respondió con estado ${response.status}`);
  }

  const data = (await response.json()) as OpenMeteoResponse;

  const daily: WeatherDay[] = data.daily.time.map((date, index) => {
    const code = data.daily.weather_code[index] ?? 0;
    return {
      date,
      weatherCode: code,
      description: describeWeather(code),
      max: Math.round(data.daily.temperature_2m_max[index] ?? 0),
      min: Math.round(data.daily.temperature_2m_min[index] ?? 0),
    };
  });

  return {
    current: {
      temperature: Math.round(data.current.temperature_2m),
      apparentTemperature: Math.round(data.current.apparent_temperature),
      humidity: Math.round(data.current.relative_humidity_2m),
      windSpeed: Math.round(data.current.wind_speed_10m),
      weatherCode: data.current.weather_code,
      description: describeWeather(data.current.weather_code),
      isDay: data.current.is_day === 1,
    },
    daily,
    timezone: data.timezone,
    updatedAt: new Date().toISOString(),
  };
}
