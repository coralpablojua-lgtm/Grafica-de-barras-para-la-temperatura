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

    const temperatura = document.createElement("p");
    temperatura.className = "temperature";
    temperatura.textContent =
        `${actual.temperature_2m}${simbolo}`;

    const descripcion = document.createElement("p");
    descripcion.textContent =
        descripcionClima(actual.weather_code);

    const sensacion = document.createElement("p");
    sensacion.textContent =
        `Sensación térmica: ${actual.apparent_temperature}${simbolo}`;

    const humedad = document.createElement("p");
    humedad.textContent =
        `Humedad: ${actual.relative_humidity_2m}%`;

    const viento = document.createElement("p");
    viento.textContent =
        `Viento: ${actual.wind_speed_10m} km/h`;

    const hora = document.createElement("p");
    hora.textContent =
        `Actualizado: ${formatearHora(actual.time)}`;

    tarjeta.append(
        titulo,
        ubicacion,
        icono,
        temperatura,
        descripcion,
        sensacion,
        humedad,
        viento,
        hora
    );

    tarjeta.classList.remove("hidden");
}

// Construir el gráfico de las próximas 8 horas
export function mostrarGrafico(horas, unidad) {
    const contenedor = document.getElementById("hourly-chart");
    contenedor.innerHTML = "";

    if (!horas || horas.length === 0) {
        contenedor.textContent = "No hay datos horarios disponibles.";
        return;
    }

    const temperaturas = horas.map(hora => hora.temperature);
    const minima = Math.min(...temperaturas);
    const maxima = Math.max(...temperaturas);
    const diferencia = maxima - minima || 1;

    horas.forEach(hora => {
        const columna = document.createElement("div");
        columna.className = "bar-item";

        const valor = document.createElement("span");
        valor.className = "bar-value";
        valor.textContent =
            `${hora.temperature}${unidadTemperatura(unidad)}`;

        const barra = document.createElement("div");
        barra.className = "bar";

        const relleno = document.createElement("div");
        relleno.className = "bar-fill";

        const altura =
            35 + ((hora.temperature - minima) / diferencia) * 100;

        relleno.style.height = `${altura}px`;

        barra.appendChild(relleno);

        const horaTexto = document.createElement("span");
        horaTexto.className = "bar-time";
        horaTexto.textContent = formatearHora(hora.time);

        columna.append(valor, barra, horaTexto);
        contenedor.appendChild(columna);
    });

    document.getElementById("hourly-card").classList.remove("hidden");
}

// Mostrar el historial de ciudades
export function mostrarHistorial(historial, alSeleccionar, alEliminar) {
    const contenedor = document.getElementById("history-list");
    contenedor.innerHTML = "";

    if (historial.length === 0) {
        contenedor.textContent = "Todavía no hay ciudades consultadas.";
        return;
    }

    historial.forEach((ciudad, indice) => {
        const elemento = document.createElement("div");
        elemento.className = "history-item";

        const botonCiudad = document.createElement("button");
        botonCiudad.type = "button";
        botonCiudad.textContent = ciudad.name;
        botonCiudad.addEventListener("click", () => {
            alSeleccionar(ciudad);
        });

        const botonEliminar = document.createElement("button");
        botonEliminar.type = "button";
        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", () => {
            alEliminar(indice);
        });

        elemento.append(botonCiudad, botonEliminar);
        contenedor.appendChild(elemento);
    });
}