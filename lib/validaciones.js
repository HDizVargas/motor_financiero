/**
 * Función para evitar concatenaciones accidentales y valores NaN
 * @param {number|string} valor - Valor que comprobaremos
 * @param {string} nombre - Nombre del campo para mensajes de error
 * @returns {number}
*/
export function numeroFinito(valor, nombre) {
    if (typeof valor == "boolean" || valor == null || valor == "") {
        throw new TypeError(`El campo ${nombre} debe ser un número válido`);
    }
    const numero = Number(valor);
    if(!Number.isFinite(numero)) {
        throw new TypeError(`El campo ${nombre} no es un número finito`);
    }
    return numero;
}