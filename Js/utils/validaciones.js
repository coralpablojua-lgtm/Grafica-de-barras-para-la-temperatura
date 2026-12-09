export function validarBusqueda(nombre) {

    // Eliminar espacios al inicio y al final
    const ciudad = nombre.trim();

    // Comprobar que tenga mínimo 2 caracteres
    if (ciudad.length < 2) {

        return {
            valido: false,
            mensaje: "Escribe al menos 2 caracteres."
        };

    }

    // Si cumple las condiciones
    return {
        valido: true,
        valor: ciudad
    };

}