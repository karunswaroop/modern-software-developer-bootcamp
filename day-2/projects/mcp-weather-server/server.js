import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const WEATHER_DATA = {
  "New York": {
    temperature: 22,
    condition: "Partly Cloudy",
    humidity: 58,
    windSpeed: 15,
    feelsLike: 21,
    forecastBase: [
      { high: 24, low: 16, condition: "Sunny", rainChance: 10 },
      { high: 22, low: 15, condition: "Partly Cloudy", rainChance: 25 },
      { high: 19, low: 13, condition: "Rain", rainChance: 80 },
      { high: 20, low: 14, condition: "Cloudy", rainChance: 40 },
      { high: 23, low: 16, condition: "Sunny", rainChance: 5 },
      { high: 25, low: 17, condition: "Sunny", rainChance: 10 },
      { high: 21, low: 14, condition: "Thunderstorms", rainChance: 70 },
    ],
  },
  London: {
    temperature: 15,
    condition: "Overcast",
    humidity: 72,
    windSpeed: 20,
    feelsLike: 13,
    forecastBase: [
      { high: 16, low: 10, condition: "Cloudy", rainChance: 45 },
      { high: 14, low: 9, condition: "Rain", rainChance: 75 },
      { high: 15, low: 10, condition: "Drizzle", rainChance: 60 },
      { high: 17, low: 11, condition: "Partly Cloudy", rainChance: 30 },
      { high: 18, low: 12, condition: "Sunny", rainChance: 15 },
      { high: 16, low: 10, condition: "Overcast", rainChance: 50 },
      { high: 14, low: 8, condition: "Rain", rainChance: 80 },
    ],
  },
  Tokyo: {
    temperature: 26,
    condition: "Humid",
    humidity: 75,
    windSpeed: 10,
    feelsLike: 29,
    forecastBase: [
      { high: 28, low: 22, condition: "Humid", rainChance: 30 },
      { high: 27, low: 21, condition: "Partly Cloudy", rainChance: 25 },
      { high: 29, low: 23, condition: "Sunny", rainChance: 10 },
      { high: 26, low: 20, condition: "Rain", rainChance: 70 },
      { high: 25, low: 19, condition: "Thunderstorms", rainChance: 85 },
      { high: 27, low: 21, condition: "Cloudy", rainChance: 40 },
      { high: 28, low: 22, condition: "Sunny", rainChance: 15 },
    ],
  },
  Paris: {
    temperature: 18,
    condition: "Sunny",
    humidity: 55,
    windSpeed: 12,
    feelsLike: 17,
    forecastBase: [
      { high: 20, low: 12, condition: "Sunny", rainChance: 5 },
      { high: 21, low: 13, condition: "Partly Cloudy", rainChance: 20 },
      { high: 19, low: 11, condition: "Cloudy", rainChance: 35 },
      { high: 17, low: 10, condition: "Rain", rainChance: 65 },
      { high: 18, low: 11, condition: "Drizzle", rainChance: 50 },
      { high: 20, low: 12, condition: "Sunny", rainChance: 10 },
      { high: 22, low: 14, condition: "Sunny", rainChance: 5 },
    ],
  },
  Sydney: {
    temperature: 24,
    condition: "Clear",
    humidity: 60,
    windSpeed: 18,
    feelsLike: 25,
    forecastBase: [
      { high: 26, low: 18, condition: "Sunny", rainChance: 5 },
      { high: 25, low: 17, condition: "Clear", rainChance: 10 },
      { high: 23, low: 16, condition: "Partly Cloudy", rainChance: 20 },
      { high: 22, low: 15, condition: "Cloudy", rainChance: 45 },
      { high: 24, low: 17, condition: "Sunny", rainChance: 10 },
      { high: 27, low: 19, condition: "Clear", rainChance: 5 },
      { high: 26, low: 18, condition: "Sunny", rainChance: 8 },
    ],
  },
  Mumbai: {
    temperature: 32,
    condition: "Hazy",
    humidity: 78,
    windSpeed: 14,
    feelsLike: 36,
    forecastBase: [
      { high: 33, low: 26, condition: "Hazy", rainChance: 20 },
      { high: 34, low: 27, condition: "Humid", rainChance: 35 },
      { high: 32, low: 26, condition: "Thunderstorms", rainChance: 75 },
      { high: 31, low: 25, condition: "Rain", rainChance: 80 },
      { high: 33, low: 27, condition: "Partly Cloudy", rainChance: 30 },
      { high: 34, low: 28, condition: "Sunny", rainChance: 15 },
      { high: 33, low: 26, condition: "Humid", rainChance: 40 },
    ],
  },
  "San Francisco": {
    temperature: 17,
    condition: "Foggy",
    humidity: 80,
    windSpeed: 22,
    feelsLike: 14,
    forecastBase: [
      { high: 18, low: 11, condition: "Foggy", rainChance: 15 },
      { high: 19, low: 12, condition: "Partly Cloudy", rainChance: 10 },
      { high: 17, low: 10, condition: "Fog", rainChance: 20 },
      { high: 20, low: 13, condition: "Sunny", rainChance: 5 },
      { high: 18, low: 11, condition: "Cloudy", rainChance: 30 },
      { high: 16, low: 10, condition: "Foggy", rainChance: 25 },
      { high: 19, low: 12, condition: "Sunny", rainChance: 5 },
    ],
  },
  Berlin: {
    temperature: 14,
    condition: "Cloudy",
    humidity: 65,
    windSpeed: 16,
    feelsLike: 12,
    forecastBase: [
      { high: 15, low: 7, condition: "Cloudy", rainChance: 40 },
      { high: 13, low: 6, condition: "Rain", rainChance: 70 },
      { high: 16, low: 8, condition: "Partly Cloudy", rainChance: 25 },
      { high: 18, low: 9, condition: "Sunny", rainChance: 10 },
      { high: 17, low: 8, condition: "Sunny", rainChance: 15 },
      { high: 14, low: 6, condition: "Overcast", rainChance: 55 },
      { high: 12, low: 5, condition: "Rain", rainChance: 75 },
    ],
  },
};

const CONDITIONS = [
  "Sunny", "Partly Cloudy", "Cloudy", "Overcast",
  "Rain", "Drizzle", "Thunderstorms", "Foggy", "Clear",
];

function seededRandom(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0;
  }
  return function () {
    h = (h ^ (h >>> 16)) * 0x45d9f3b;
    h = (h ^ (h >>> 16)) * 0x45d9f3b;
    h = h ^ (h >>> 16);
    return (h >>> 0) / 0xffffffff;
  };
}

function generateRandomWeather(city) {
  const rand = seededRandom(city);
  const temperature = Math.round(10 + rand() * 20);
  const condition = CONDITIONS[Math.floor(rand() * CONDITIONS.length)];
  const humidity = Math.round(30 + rand() * 60);
  const windSpeed = Math.round(5 + rand() * 30);
  const feelsLike = temperature + Math.round(rand() * 4 - 2);
  return { temperature, condition, humidity, windSpeed, feelsLike };
}

function generateRandomForecast(city, days) {
  const rand = seededRandom(city + "_forecast");
  const forecast = [];
  const today = new Date();
  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i + 1);
    const high = Math.round(15 + rand() * 20);
    const low = high - Math.round(3 + rand() * 8);
    const condition = CONDITIONS[Math.floor(rand() * CONDITIONS.length)];
    const rainChance = Math.round(rand() * 100);
    forecast.push({
      date: date.toISOString().split("T")[0],
      high,
      low,
      condition,
      rainChance,
    });
  }
  return forecast;
}

function getForecastDates(days) {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i + 1);
    dates.push(date.toISOString().split("T")[0]);
  }
  return dates;
}

const server = new McpServer({ name: "weather-server", version: "1.0.0" });

server.tool(
  "get_current_weather",
  "Get the current weather for a city",
  { city: z.string().describe("City name") },
  async ({ city }) => {
    const data = WEATHER_DATA[city];
    let result;

    if (data) {
      result = {
        city,
        temperature: data.temperature,
        condition: data.condition,
        humidity: data.humidity,
        windSpeed: data.windSpeed,
        feelsLike: data.feelsLike,
      };
    } else {
      const random = generateRandomWeather(city);
      result = { city, ...random };
    }

    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.tool(
  "get_forecast",
  "Get a weather forecast for a city",
  {
    city: z.string().describe("City name"),
    days: z.number().min(1).max(7).describe("Number of forecast days (1-7)"),
  },
  async ({ city, days }) => {
    const data = WEATHER_DATA[city];
    let forecast;

    if (data) {
      const dates = getForecastDates(days);
      forecast = data.forecastBase.slice(0, days).map((day, i) => ({
        date: dates[i],
        ...day,
      }));
    } else {
      forecast = generateRandomForecast(city, days);
    }

    const result = { city, forecast };
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
