import {
    buscarCiudades,
    obtenerClima
} from "./api/clima.js";

import {
    obtenerHistorial,
    guardarEnHistorial,
    eliminarDelHistorial,
    obtenerUnidad,
    guardarUnidad
} from "./services/storage.js";

import { validarBusqueda } from "./utils/validaciones.js";

import {
    mostrarMensaje,
    limpiarResultados,
    mostrarResultados,
    mostrarClima,
    mostrarGrafico,
    mostrarHistorial
} from "./ui/clima.js";

const formulario = document.getElementById("search-form");
const entradaCiudad = document.getElementById("city-input");
const botonBuscar = document.getElementById("search-button");
const mensajeBusqueda = document.getElementById("search-message");

const botonesUnidad = document.querySelectorAll(".unit-button");

let ciudadActual = null;
let unidadActual = obtenerUnidad();

async function consultarCiudad(ciudad) {
    botonBuscar.disabled = true;

    mostrarMensaje(mensajeBusqueda, "Consultando el clima...");

    try {
        const clima = await obtenerClima(ciudad, unidadActual);

        ciudadActual = ciudad;

        mostrarClima(ciudad, clima, unidadActual);

        const indiceActual = clima.hourly.time.findIndex(
    hora => hora >= clima.current.time.slice(0, 13)
);

const horas = clima.hourly.time
    .slice(indiceActual, indiceActual + 8)
    .map((hora, indice) => ({
        time: hora,
        temperature:
            clima.hourly.temperature_2m[indiceActual + indice]
    }));

mostrarGrafico(horas, unidadActual);

        mostrarGrafico(horas.slice(0, 8), unidadActual);

        const historial = guardarEnHistorial(ciudad);

        mostrarHistorial(
            historial,
            consultarCiudad,
            eliminarCiudad
        );

        mostrarMensaje(mensajeBusqueda, "Clima actualizado correctamente.");
    } catch (error) {
        console.error(error);
        mostrarMensaje(
            mensajeBusqueda,
            "No fue posible consultar el clima.",
            true
        );
    } finally {
        botonBuscar.disabled = false;
    }
}

function eliminarCiudad(indice) {
    const historial = eliminarDelHistorial(indice);

    mostrarHistorial(
        historial,
        consultarCiudad,
        eliminarCiudad
    );
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const validacion = validarBusqueda(entradaCiudad.value);

    if (!validacion.valido) {
        mostrarMensaje(
            mensajeBusqueda,
            validacion.mensaje,
            true
        );
        return;
    }

    botonBuscar.disabled = true;
    limpiarResultados();

    try {
        mostrarMensaje(mensajeBusqueda, "Buscando ciudad...");

        const ciudades = await buscarCiudades(validacion.valor);

        if (ciudades.length === 0) {
            mostrarMensaje(
                mensajeBusqueda,
                "No encontramos esa ciudad.",
                true
            );
            return;
        }
        
        if (ciudades.length === 1) {
            await consultarCiudad(ciudades[0]);
            return;
        }

        mostrarResultados(ciudades, consultarCiudad);

        mostrarMensaje(
            mensajeBusqueda,
            "Selecciona la ciudad correcta."
        );

    } catch (error) {
        console.error(error);

        mostrarMensaje(
            mensajeBusqueda,
            "Error al buscar la ciudad.",
            true
        );
    } finally {
        botonBuscar.disabled = false;
    }
});

botonesUnidad.forEach(boton => {
    boton.addEventListener("click", async () => {
        unidadActual = boton.dataset.unit;

        guardarUnidad(unidadActual);

        botonesUnidad.forEach(elemento => {
            elemento.classList.toggle(
                "active",
                elemento === boton
            );
        });

        if (ciudadActual) {
            await consultarCiudad(ciudadActual);
        }
    });
});

mostrarHistorial(
    obtenerHistorial(),
    consultarCiudad,
    eliminarCiudad
);

botonesUnidad.forEach(boton => {
    boton.classList.toggle(
        "active",
        boton.dataset.unit === unidadActual
    );
});