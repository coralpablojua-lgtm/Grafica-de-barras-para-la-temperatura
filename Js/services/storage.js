import {
    STORAGE_KEYS,
    MAX_HISTORY
} from "../config.js";


// Leer información guardada
function leerDatos(clave, valorInicial) {

    try {

        const datos = localStorage.getItem(clave);

        return datos ? JSON.parse(datos) : valorInicial;

    } catch (error) {

        console.error("Error leyendo datos:", error);

        return valorInicial;

    }

}


// Obtener historial
export function obtenerHistorial() {

    const historial = leerDatos(
        STORAGE_KEYS.history,
        []
    );

    return Array.isArray(historial) ? historial : [];

}


// Guardar una ciudad en el historial
export function guardarEnHistorial(ciudad) {

    const historial = obtenerHistorial();

    const identificador =
        `${ciudad.name}-${ciudad.latitude}-${ciudad.longitude}`
        .toLowerCase();

    const nuevoHistorial = [

        ciudad,

        ...historial.filter(item =>

            `${item.name}-${item.latitude}-${item.longitude}`
                .toLowerCase() !== identificador

        )

    ].slice(0, MAX_HISTORY);

    localStorage.setItem(
        STORAGE_KEYS.history,
        JSON.stringify(nuevoHistorial)
    );

    return nuevoHistorial;

}

// Eliminar ciudad del historial
export function eliminarDelHistorial(indice) {

    const historial = obtenerHistorial();

    historial.splice(indice, 1);

    localStorage.setItem(
        STORAGE_KEYS.history,
        JSON.stringify(historial)
    );

    return historial;

}


// Obtener unidad de temperatura
export function obtenerUnidad() {

    const unidad = localStorage.getItem(
        STORAGE_KEYS.unit
    );

    return unidad === "fahrenheit"
        ? "fahrenheit"
        : "celsius";

}


// Guardar unidad de temperatura
export function guardarUnidad(unidad) {

    localStorage.setItem(
        STORAGE_KEYS.unit,
        unidad
    );

}