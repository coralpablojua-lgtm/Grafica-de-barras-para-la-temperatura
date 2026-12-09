import {
    descripcionClima,
    simboloClima,
    formatearHora,
    nombreUbicacion,
    unidadTemperatura
} from "../utils/formato.js";

// Mostrar un mensaje en pantalla
export function mostrarMensaje(elemento, texto, esError = false) {
    elemento.textContent = texto;
    elemento.className = esError ? "mensaje error" : "mensaje";
}

// Limpiar los resultados de búsqueda
export function limpiarResultados() {
    document.getElementById("city-results").innerHTML = "";
}

// Mostrar las ciudades encontradas
export function mostrarResultados(ciudades, alSeleccionar) {
    const contenedor = document.getElementById("city-results");
    contenedor.innerHTML = "";

    ciudades.forEach(ciudad => {
        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "city-option";
        boton.textContent =
            `${ciudad.name} - ${nombreUbicacion(ciudad)}`;

        boton.addEventListener("click", () => {
            alSeleccionar(ciudad);
        });

        contenedor.appendChild(boton);
    });
}

// Mostrar la información del clima actual
export function mostrarClima(ciudad, clima, unidad) {
    const tarjeta = document.getElementById("weather-card");
    const actual = clima.current;
    const simbolo = unidadTemperatura(unidad);

    tarjeta.innerHTML = "";

    const titulo = document.createElement("h2");
    titulo.textContent = ciudad.name;

    const ubicacion = document.createElement("p");
    ubicacion.textContent = nombreUbicacion(ciudad);

    const icono = document.createElement("p");
    icono.className = "weather-icon";
    icono.textContent = simboloClima(
        actual.weather_code,
        actual.is_day
    );