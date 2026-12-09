// URL para buscar ciudades
export const API_GEOCODING =
    "https://geocoding-api.open-meteo.com/v1/search";

// URL para consultar el clima
export const API_WEATHER =
    "https://api.open-meteo.com/v1/forecast";

// Claves para guardar información
export const STORAGE_KEYS = {

    history: "dashboard_clima_historial",

    unit: "dashboard_clima_unidad"

};

// Máximo de ciudades en el historial
export const MAX_HISTORY = 5;

// Cantidad de horas del gráfico
export const HOURLY_COUNT = 8;