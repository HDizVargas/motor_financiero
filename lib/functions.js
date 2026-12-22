/**
 * Devuelve la fecha y hora en formato DD-MM-YYYY HH:mm
 * @param {Date} [fecha]
 * @returns {string}
 */
export function obtenerFechaLocalISO(fecha = new Date()) {
    const pad = (n) => String(n).padStart(2, "0");

    const dia = pad(fecha.getDate());
    const mes = pad(fecha.getMonth() + 1);
    const año = fecha.getFullYear();
    const horas = pad(fecha.getHours());
    const minutos = pad(fecha.getMinutes());

    return `${dia}-${mes}-${año} ${horas}:${minutos}`;
}

/**
 * Funcion para añadir un nuevo registro al historial
 * @param {{*}} - Registro a añadir sin 'id' ni 'fecha'
 * @param {Array} - Historial completo
 * @param {HTMLTableElement} tbody - Cuerpo de la tabla donde se añadirán los registros 
 */
export function añadirRegistro(nuevoRegistro, historial, tbody){
    tbody.innerHTML = null;
    historial.push({
        id: historial.length + 1,
        ...nuevoRegistro,
        fecha: obtenerFechaLocalISO()
    });
    historial.map((registro)=>{
        const tr = document.createElement("tr");
        Object.values(registro).map((campo) => {
            const td = document.createElement("td");
            td.textContent = campo;
            tr.appendChild(td);
        })
        tbody.appendChild(tr);
    })
}