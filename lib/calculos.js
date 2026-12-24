import { numeroFinito } from "./validaciones.js";

/**
 * Calcula el interes simple o compuesto y devuelve los intereses generados y el total
 * @param {number|string} capitalInicial - Capital inicial (no negativo)
 * @param {number|string} tasaAnual - Tasa anual en porcentaje 
 * @param {number|string} años - Número de años (mayor que cero)
 * @param {"simple"|"compuesto"} [formula] - La formula que se debe aplicar (default=simple)
 * @returns {{interes: number, total: number}} 
 */
export function calcularInteres(capitalInicial, tasaAnual, años, formula = "simple") {
    const capital = numeroFinito(capitalInicial, "capitalInicial");
    const tasa = numeroFinito(tasaAnual, "tasaAnual");
    const tiempo = numeroFinito(años, "años");

    if (capital < 0) {
        throw new RangeError("El capital deber ser mayor o igual que 0");
    }
    if (tasa < 0 || tasa > 100) {
        throw new RangeError("La tasa anual debe estar entre un 0% y un 100%");
    }
    if (tiempo <= 0) {
        throw new RangeError("La cantidad de años debe ser mayor que 0");
    }

    let interes;
    let total;

    switch (formula) {
        case "compuesto":
            total = capital * Math.pow(1 + tasa / 100, tiempo);
            interes = total - capital;
            break;
        case "simple":
            interes = capital * (tasa / 100) * tiempo;
            total = capital + interes;
            break;
        default:
            throw new RangeError("El calculo debe ser simple o compuesto");
    }

    return {
        interes: Number(interes.toFixed(2)),
        total: Number(total.toFixed(2))
    }
};

/**
 * Calcula la rentabilidad en porcentaje (ROI)
 * @param {number|string} capitalInvertido - El capital inicial invertido
 * @param {number|string} valorActual - El valor generado a partir del capital invertido
 * @returns {{beneficio:number, roi:number}}
 */
export function calcularROI(capitalInvertido, valorActual) {
    const base = numeroFinito(capitalInvertido, "capitalInvertido");
    const actual = numeroFinito(valorActual, "valorActual");

    if (base <= 0) {
        throw new RangeError("El capital invertido no puede ser menor o igual a 0");
    }

    const beneficio = actual - base;
    const roi = (beneficio / base) * 100;

    return {
        beneficio: Number(beneficio.toFixed(2)),
        roi: Number(roi.toFixed(2))
    }
}

/**
 * Calcula un valor futuro con aportación periódica constante
 * @param {number|string} aporteMensual - Cantidad depositada cada mes
 * @param {number|string} tasaAnual - La tasa anual (en %)
 * @param {number|string} meses - Los meses a calcular
 * @returns {{aportado:number, interes: number, total: number}}
 */
export function calcularAportacionPeriodica(aporteMensual, tasaAnual, meses) {
    const aporte = numeroFinito(aporteMensual, "aporteMensual");
    // Obtenemos la tasa mensual a partir de la misma tasa anual
    const tasaMensual = numeroFinito(tasaAnual, "tasaAnual") / 100 / 12;
    // Necesitamos un numero entero en caso de una introducción con decimales
    const tiempo = Math.trunc(numeroFinito(meses, "meses"));

    console.log(tasaMensual);

    if (tiempo <= 0) {
        throw new RangeError("Los meses tienen que ser mayores a 0");
    }

    let total;
    if (tasaMensual === 0) {
        total = aporte * tiempo;
    } else {
        total = aporte * (((1 + tasaMensual) ** tiempo - 1) / tasaMensual);
    }
    const aportado = aporte * tiempo;
    const interes = total - aportado;

    return {
        aportado: Number(aportado.toFixed(2)),
        interes: Number(interes.toFixed(2)),
        total: Number(total.toFixed(2))
    }
}

/**
 * Ajusta un importe futuro por inflación para estimar el poder adquisitivo actual
 * @param {number|string} capitalFuturo - Importe futuro
 * @param {number|string} inflacionAnual - Inflación media anual (en %)
 * @param {number|string} años - Años transcurridos
 * @returns {{poderAdquisitivo: number, perdida: number}}
 */
export function ajustarPorInflacion(capitalFuturo, inflacionAnual, años) {
    const futuro = numeroFinito(capitalFuturo, "capitalFuturo");
    const inflacion = numeroFinito(inflacionAnual, "inflacionAnual");
    const tiempo = numeroFinito(años, "años");

    if (futuro < 0) {
        throw new RangeError("El capital futuro no puede ser menor a 0");
    }
    if (tiempo <=0) {
        throw new RangeError("Los años transcurridos tienen que ser mayor a 0");
    }
    
    const factor = (1 + inflacion / 100) ** tiempo;
    if(factor <= 0){
        throw new RangeError("La inflación hace inviable el cálculo del factor");
    }

    const poderAdquisitivo = futuro / factor;
    const perdida = futuro - poderAdquisitivo;

    return {
        poderAdquisitivo: Number(poderAdquisitivo.toFixed(2)),
        perdida: Number(perdida.toFixed(2))
    }
}

/**
 * Estima en cuantos años se duplica el capital segun la regla del 72
 * @param {number|string} tasaAnual - Tasa anual (en %)
 * @returns {{añosEstimados:number}}
 */
export function añosParaDuplicar(tasaAnual) {
    const tasa = numeroFinito(tasaAnual, "tasaAnual");

    if (tasa <= 0) {
        throw new RangeError("La tasa anual debe ser mayor de 0");
    }

    const añosEstimados = 72 / tasa;
    return {
        añosEstimados: Number(añosEstimados.toFixed(1))
    }
}