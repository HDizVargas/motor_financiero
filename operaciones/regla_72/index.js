import { añosParaDuplicar } from "../../lib/calculos.js";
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
        tasaAnual: datos.get("tasa-anual")
    }

    try {
        const calculo = añosParaDuplicar(campos.tasaAnual);
        const nuevoRegistro = {
            tasaAnual: `${campos.tasaAnual}%`,
            añosEstimados: calculo.añosEstimados,
        };

        resultadosDiv.innerHTML = `
            <p>Años estimados: ${calculo.añosEstimados}</p>
        `;

        añadirRegistro(nuevoRegistro, historial, tbody);
    } catch (error) {
        // Mensajes de error del formulario
        resultadosDiv.innerHTML = "";
        errorMsg.textContent = error.message;
    }
})