import {
    FiSun,
    FiCloud,
    FiCloudRain,
    FiCloudSnow,
    FiCloudLightning,
} from "react-icons/fi";

const WEATHER_CACHE = new Map();
const COORDINATE_CACHE = new Map();

const WEATHER_CACHE_TIME = 30 * 60 * 1000;
const COORDINATE_CACHE_TIME = 7 * 24 * 60 * 60 * 1000;

const WEATHER_CODES = {
    0: "Clear",
    1: "Mostly Clear",
    2: "Partly Cloudy",
    3: "Cloudy",
    45: "Foggy",
    48: "Foggy",
    51: "Light Drizzle",
    53: "Moderate Drizzle",
    55: "Heavy Drizzle",
    61: "Light Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",
    71: "Light Snow",
    73: "Moderate Snow",
    75: "Heavy Snow",
    80: "Light Rain Showers",
    81: "Moderate Rain Showers",
    82: "Heavy Rain Showers",
    85: "Light Snow Showers",
    86: "Heavy Snow Showers",
    95: "Thunderstorm",
    96: "Thunderstorm with Hail",
    99: "Thunderstorm with Hail",
};

async function getCoordinates(timezone) {
    const cached = COORDINATE_CACHE.get(timezone);

    if (
        cached &&
        Date.now() - cached.timestamp < COORDINATE_CACHE_TIME
    ) {
        return cached.data;
    }

    const city =
        timezone.split("/").pop()?.replace(/_/g, " ") ?? "";

    const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            city
        )}&count=1&language=en&format=json`
    );

    if (!response.ok) return null;

    const json = await response.json();

    if (!json.results?.length) return null;

    const coords = {
        lat: json.results[0].latitude,
        lon: json.results[0].longitude,
    };

    COORDINATE_CACHE.set(timezone, {
        data: coords,
        timestamp: Date.now(),
    });

    return coords;
}

export async function fetchWeather(timezone) {
    const cached = WEATHER_CACHE.get(timezone);

    if (
        cached &&
        Date.now() - cached.timestamp < WEATHER_CACHE_TIME
    ) {
        return cached.data;
    }

    const coords = await getCoordinates(timezone);

    if (!coords) {
        throw new Error("Unable to determine location.");
    }

    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true&hourly=relative_humidity_2m&timezone=${encodeURIComponent(
            timezone
        )}`
    );

    if (!response.ok) {
        throw new Error("Weather request failed.");
    }

    const json = await response.json();
    const timeIndex = json.hourly?.time?.indexOf(json.current_weather.time) ?? -1;
    const currentHumidity = json.hourly?.relative_humidity_2m?.[timeIndex !== -1 ? timeIndex : 0] ?? 0;

    const weather = {
        temperature: Math.round(
            json.current_weather.temperature
        ),

        condition:
            WEATHER_CODES[
                json.current_weather.weathercode
            ] || "Unknown",

        humidity: currentHumidity,

        windSpeed: Math.round(
            json.current_weather.windspeed
        ),

        time: json.current_weather.time,
        lastUpdated: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };

    WEATHER_CACHE.set(timezone, {
        data: weather,
        timestamp: Date.now(),
    });

    return weather;
}

export function getWeatherIcon(condition) {
    switch (condition) {
        case "Clear":
        case "Mostly Clear":
            return FiSun;

        case "Cloudy":
        case "Partly Cloudy":
        case "Foggy":
            return FiCloud;

        case "Light Rain":
        case "Moderate Rain":
        case "Heavy Rain":
        case "Light Drizzle":
        case "Moderate Drizzle":
        case "Heavy Drizzle":
        case "Light Rain Showers":
        case "Moderate Rain Showers":
        case "Heavy Rain Showers":
            return FiCloudRain;

        case "Light Snow":
        case "Moderate Snow":
        case "Heavy Snow":
        case "Light Snow Showers":
        case "Heavy Snow Showers":
            return FiCloudSnow;

        case "Thunderstorm":
        case "Thunderstorm with Hail":
            return FiCloudLightning;

        default:
            return FiCloud;
    }
}