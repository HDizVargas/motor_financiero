import { calcularAportacionPeriodica } from "../../lib/calculos.js";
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
        aporteMensual: datos.get("aporte-mensual"),
        tasaAnual: datos.get("tasa-anual"),
        meses: datos.get("meses")
    }

    try {
        const calculo = calcularAportacionPeriodica(campos.aporteMensual, campos.tasaAnual, campos.meses);
        const nuevoRegistro = {
            aporteMensual: `${campos.aporteMensual}€`,
            tasaAnual: `${campos.tasaAnual}%`,
            meses: campos.meses,
            aportado: `${calculo.aportado}€`,
            interes: `${calculo.interes}€`,
            total: `${calculo.total}€`
        };

        resultadosDiv.innerHTML = `
            <p>Aportado: ${calculo.aportado}€</p>
            <p>Interes: ${calculo.interes}€</p>
            <p>Total: ${calculo.total}€</p>
        `;

        añadirRegistro(nuevoRegistro, historial, tbody);
    } catch (error) {
        // Mensajes de error del formulario
        resultadosDiv.innerHTML = "";
        errorMsg.textContent = error.message;
    }
})