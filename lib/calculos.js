import {numeroFinito} from './validaciones.js';

/**
 * Calcula el interes simple y devuelve los intereses generados y el total
 * @param {number|string} capitalInicial - Capital inicial (no negativo)
 * @param {number|string} tasaAnual - Tasa anual en porcentaje 
 * @param {number|string} años - Número de años (mayor que cero)
 * @returns {{interes: number, total: number}} 
 */
export function calcularInteresSimple(capitalInicial, tasaAnual, años) {
    const capital = numeroFinito(capitalInicial, "capitalInicial");
    const tasa = numeroFinito(tasaAnual, "tasaAnual");
    const tiempo = numeroFinito(años, "años");

    if(capital < 0) {
        throw new RangeError("El capital deber ser mayor o igual que 0");
    }
    if(tasa < 0 || tasa > 100) {
        throw new RangeError("La tasa anual debe estar entre un 0% y un 100%");
    }
    if(tiempo <= 0) {
        throw new RangeError("La cantidad de años debe ser mayor que 0");
    }

    const interes = capital * (tasa / 100) * tiempo;
    const total = capital + interes;

    return {
        interes: Number(interes.toFixed(2)),
        total: Number(total.toFixed(2))
    }
}