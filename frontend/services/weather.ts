import axios from "axios";

export interface HourlyWeather {
  time: string[];
  temperature_2m: number[];
  precipitation_probability: number[];
  wind_speed_10m: number[]; // Add this line
}

export interface WeatherResponse {
  current: any;
  hourly: HourlyWeather;
  daily: any;
}

const GEO_URL = "https://nominatim.openstreetmap.org/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

export const getCoordinates = async (city: string) => {
  const res = await axios.get(GEO_URL, { params: { q: city, format: "json", limit: 1 } });
  if (!res.data.length) throw new Error("City not found");
  return res.data[0];
};

export const getWeather = async (lat: number, lon: number): Promise<WeatherResponse> => {
  // 1. Ensure the numbers are valid and fixed to decimal places
  const latitude = Number(lat).toFixed(4);
  const longitude = Number(lon).toFixed(4);

  const res = await axios.get(WEATHER_URL, {
    params: {
      latitude,
      longitude,
      current: "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,uv_index",
      // Remove any spaces after commas in these strings
      hourly: "temperature_2m,precipitation_probability,wind_speed_10m",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_sum",
      timezone: "auto",
    },
  });
  return res.data;
};

export const getCityContext = (city: string) => {
  const cityName = city.split(',')[0].trim();
  // Dynamically fetches a landmark image from the web based on city name
  const imageUrl = `https://loremflickr.com/1600/900/${encodeURIComponent(cityName)},landmark/all`;
  return { cityName, imageUrl };
};
export const getWeatherMood = (code: number) => {
  // Simple mapping: 0-1 clear, 2-4 cloudy, 5+ rain/storm
  if (code <= 1) return "from-amber-500 to-orange-700"; // Sunny
  if (code <= 4) return "from-slate-600 to-slate-900";   // Cloudy
  return "from-blue-700 to-indigo-900";                  // Rainy
};

export const getTemperaturePalette = (temperatureC: number) => {
  if (temperatureC <= 0) {
    return {
      background: "linear-gradient(135deg, #172554 0%, #2563eb 100%)",
      accent: "#60a5fa",
      foreground: "#eff6ff",
    };
  }
  if (temperatureC <= 10) {
    return {
      background: "linear-gradient(135deg, #1e3a8a 0%, #0ea5e9 100%)",
      accent: "#7dd3fc",
      foreground: "#f0f9ff",
    };
  }
  if (temperatureC <= 20) {
    return {
      background: "linear-gradient(135deg, #0369a1 0%, #14b8a6 100%)",
      accent: "#5eead4",
      foreground: "#f0fdfa",
    };
  }
  if (temperatureC <= 25) {
    return {
      background: "linear-gradient(135deg, #0f766e 0%, #84cc16 100%)",
      accent: "#bef264",
      foreground: "#f7fee7",
    };
  }
  if (temperatureC <= 30) {
    return {
      background: "linear-gradient(135deg, #ca8a04 0%, #f97316 100%)",
      accent: "#fdba74",
      foreground: "#fff7ed",
    };
  }
  if (temperatureC <= 35) {
    return {
      background: "linear-gradient(135deg, #ea580c 0%, #dc2626 100%)",
      accent: "#fca5a5",
      foreground: "#fff1f2",
    };
  }
  return {
    background: "linear-gradient(135deg, #b91c1c 0%, #7f1d1d 100%)",
    accent: "#fecaca",
    foreground: "#fff1f2",
  };
};