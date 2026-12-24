import { calcularROI } from "../../lib/calculos.js";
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
        capitalInvertido: datos.get("capital-invertido"),
        valorActual: datos.get("valor-actual")
    }

    try {
        const calculo = calcularROI(campos.capitalInvertido, campos.valorActual);
        const nuevoRegistro = {
            capitalInvertido: `${campos.capitalInvertido}€`,
            valorActual: `${campos.valorActual}€`,
            beneficio: `${calculo.beneficio}€`,
            roi: `${calculo.roi}%`
        };

        resultadosDiv.innerHTML = `
            <p>Beneficios: ${calculo.beneficio}€</p>
            <p>ROI: ${calculo.roi}%</p>
        `;

        añadirRegistro(nuevoRegistro, historial, tbody);
    } catch (error) {
        // Mensajes de error del formulario
        resultadosDiv.innerHTML = "";
        errorMsg.textContent = error.message;
    }
})