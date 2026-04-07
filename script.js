const COSTO_BASE = 100;

let historialViajes = [];

document.getElementById("btnCalcular").addEventListener("click", calcularViaje);

function calcularViaje() {
    let nombre = document.getElementById("inputNombre").value.trim();
    let destino = document.getElementById("selectDestino").value;
    let dias = parseInt(document.getElementById("inputDias").value);
    let fecha = document.getElementById("inputFecha").value;

    if (!nombre || !dias || !fecha) {
        document.getElementById("divResultado").innerHTML =
            "<p style='color:red;'>⚠️ Completa todos los campos correctamente</p>";
        return;
    }

    let costo = calcularCosto(destino, dias, fecha);

    let viaje = {
        nombre,
        destino,
        dias,
        fecha,
        costo
    };

    historialViajes.push(viaje);

    let resumen = generarResumen(viaje);
    let historial = mostrarHistorial();

    document.getElementById("divResultado").innerHTML = resumen + historial;
}

function calcularCosto(destino, dias, fecha) {
    let costoTotal = COSTO_BASE * dias;

    if (destino === "playa") {
        costoTotal += 50;
    } else if (destino === "volcan") {
        costoTotal += 30;
    } else {
        costoTotal += 20;
    }

    if (dias > 5) {
        costoTotal *= 0.9;
    }

    let fechaObj = new Date(fecha);
    if (fechaObj.getMonth() === 11) {
        costoTotal *= 1.5;
    }

    return costoTotal;
}

function generarResumen(viaje) {
    let fechaFormateada = new Date(viaje.fecha).toLocaleDateString();

    return `
    <div class="card shadow mb-3">
        <div class="card-body">
            <h5 class="card-title">Resumen del Viaje</h5>
            <p><strong>Nombre:</strong> ${viaje.nombre}</p>
            <p><strong>Destino:</strong> ${viaje.destino}</p>
            <p><strong>Días:</strong> ${viaje.dias}</p>
            <p><strong>Fecha:</strong> ${fechaFormateada}</p>
            <p class="text-success"><strong>Total: Q${viaje.costo.toFixed(2)}</strong></p>
        </div>
    </div>
    `;
}

function mostrarHistorial() {
    let html = `
    <div class="card shadow">
        <div class="card-body">
            <h5>Historial de Viajes</h5>
            <ul class="list-group list-group-flush">
    `;

    historialViajes.forEach((viaje, index) => {
        html += `
        <li class="list-group-item">
            ${index + 1}. ${viaje.nombre} - ${viaje.destino} - ${viaje.dias} días 
            <span class="float-end text-primary">Q${viaje.costo.toFixed(2)}</span>
        </li>`;
    });

    html += `
            </ul>
        </div>
    </div>
    `;

    return html;
}