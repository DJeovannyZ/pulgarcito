export interface WeatherCurrent {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  description: string;
  isDay: boolean;
}

export interface WeatherDay {
  date: string;
  weatherCode: number;
  description: string;
  max: number;
  min: number;
}

export interface WeatherResponse {
  current: WeatherCurrent;
  daily: WeatherDay[];
  timezone: string;
  updatedAt: string;
}

export interface WeatherApiError {
  error: string;
}
