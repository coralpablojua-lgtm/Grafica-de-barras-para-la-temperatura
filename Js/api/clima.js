import {
    API_GEOCODING,
    API_WEATHER,
    HOURLY_COUNT
} from "../config.js";

// Función para buscar ciudades
export async function buscarCiudades(nombre) {

    const url = new URL(API_GEOCODING);

    url.search = new URLSearchParams({
        name: nombre,
        count: "10",
        language: "es",
        format: "json"
    });

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Error al buscar la ciudad");
    }

    const data = await response.json();

    return data.results || [];
}

// Función para consultar el clima
export async function obtenerClima(ciudad, unidad = "celsius") {

    const url = new URL(API_WEATHER);

    url.search = new URLSearchParams({

        latitude: ciudad.latitude,
        longitude: ciudad.longitude,

        current:
            "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m",

        hourly: "temperature_2m",

        forecast_hours: "24",

        temperature_unit: unidad,

        wind_speed_unit: "kmh",

        timezone: "auto"

    });

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Error al consultar el clima");
    }

    const data = await response.json();

    return data;
}