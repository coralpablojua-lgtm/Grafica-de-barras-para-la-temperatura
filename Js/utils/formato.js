// Tabla de códigos del clima
const WEATHER_CODES = {

    0: "Cielo despejado",
    1: "Mayormente despejado",
    2: "Parcialmente nublado",
    3: "Nublado",

    45: "Niebla",
    48: "Niebla",

    51: "Llovizna ligera",
    53: "Llovizna moderada",
    55: "Llovizna intensa",

    56: "Llovizna helada ligera",
    57: "Llovizna helada intensa",

    61: "Lluvia ligera",
    63: "Lluvia moderada",
    65: "Lluvia fuerte",

    66: "Lluvia helada ligera",
    67: "Lluvia helada fuerte",

    71: "Nevada ligera",
    73: "Nevada moderada",
    75: "Nevada fuerte",

    77: "Granos de nieve",

    80: "Chubascos ligeros",
    81: "Chubascos moderados",
    82: "Chubascos violentos",

    85: "Chubascos de nieve ligeros",
    86: "Chubascos de nieve fuertes",

    95: "Tormenta eléctrica",
    96: "Tormenta eléctrica con granizo ligero",
    99: "Tormenta eléctrica con granizo fuerte"

};

// Obtener descripción del clima
export function descripcionClima(codigo) {

    return WEATHER_CODES[codigo] ??
        "Estado del clima no disponible";

}


// Obtener emoji del clima
export function simboloClima(codigo, esDia = 1) {

    if ([95, 96, 99].includes(codigo)) {
        return "⛈️";
    }

    if ([71, 73, 75, 77, 85, 86].includes(codigo)) {
        return "❄️";
    }

    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(codigo)) {
        return "🌧️";
    }

    if ([45, 48].includes(codigo)) {
        return "🌫️";
    }

    if ([2, 3].includes(codigo)) {
        return "☁️";
    }

    return esDia ? "☀️" : "🌙";

}


// Obtener hora de medición
export function formatearHora(fecha) {

    if (!fecha) {
        return "--:--";
    }

    const hora = fecha.split("T")[1] ?? fecha;

    return hora.slice(0, 5);

}


// Obtener ubicación de la ciudad
export function nombreUbicacion(ciudad) {

    return [
        ciudad.admin1,
        ciudad.country
    ].filter(Boolean).join(", ");

}


// Obtener unidad de temperatura
export function unidadTemperatura(unidad) {

    return unidad === "fahrenheit" ? "°F" : "°C";

}