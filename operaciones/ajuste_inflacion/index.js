import { ajustarPorInflacion } from "../../lib/calculos.js";
import { añadirRegistro } from "../../lib/functions.js";

// Elementos del DOM
const formulario = document.getElementById("formulario");
const errorMsg = document.getElementById("error-msg");
const resultadosDiv = document.getElementById("resultado");
const tbody = document.getElementById("tbody");

// Historial de los registros realizados mientras estas en la página (no permanencia)
const historial = [];

formulario.addEventListener("submit", (ev) => {
    // Evita la recarga de la página
    ev.preventDefault();
    // Limpia el mensaje de error
    errorMsg.textContent = "";

    // Recogida de datos de los campos del formulario
    const datos = new FormData(formulario);
    const campos = {
        capitalFuturo: datos.get("capital-futuro"),
        inflacionAnual: datos.get("inflacion-anual"),
        años: datos.get("años")
    }

    try {
        const calculo = ajustarPorInflacion(campos.capitalFuturo, campos.inflacionAnual, campos.años);
        const nuevoRegistro = {
            capitalFuturo: `${campos.capitalFuturo}€`,
            inflacionAnual: `${campos.inflacionAnual}%`,
            años: campos.años,
            poderAdquisitivo: `${calculo.poderAdquisitivo}€`,
            perdida: `${calculo.perdida}€`
        };

        resultadosDiv.innerHTML = `
            <p>Poder adquisitivo real: ${calculo.poderAdquisitivo}€</p>
            <p>Perdida: ${calculo.perdida}€</p>
        `;

        añadirRegistro(nuevoRegistro, historial, tbody);
    } catch (error) {
        // Mensajes de error del formulario
        resultadosDiv.innerHTML = "";
        errorMsg.textContent = error.message;
    }
})