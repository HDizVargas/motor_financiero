import { calcularInteres } from "../../lib/calculos.js";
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
        capitalInicial: datos.get("capital-inicial"),
        tasaAnual: datos.get("tasa-anual"),
        años: datos.get("años")
    };

    // Operación de interes compuesto
    try {
        const calculo = calcularInteres(campos.capitalInicial, campos.tasaAnual, campos.años, "compuesto");
        const nuevoRegistro = {
            capitalInicial: `${campos.capitalInicial}€`,
            tasaAnual: `${campos.tasaAnual}%`,
            años: campos.años,
            interes: `${calculo.interes}€`,
            total: `${calculo.total}€`
        };

        resultadosDiv.innerHTML = `
            <p>Intereses: ${calculo.interes}€</p>
            <p>Total: ${calculo.total}€</p>
        `;

        añadirRegistro(nuevoRegistro, historial, tbody);
        
    } catch (error) {
        // Mensajes de error del formulario
        resultadosDiv.innerHTML = "";
        errorMsg.textContent = error.message;
    }
});