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


