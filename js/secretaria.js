// Secretaría: dice si está abierta ahora y calcula cuándo estará un certificado
// Wenzel Addug - 2º DAW

const DIAS_CERTIFICADO = 5;

function iniciarPagina() {
    mostrarEstado();

    // por defecto pongo la fecha de hoy en el campo (formato aaaa-mm-dd)
    document.getElementById("fecha-solicitud").value = fechaParaInput(new Date());

    document.getElementById("boton-calcular").onclick = calcularCertificado;
}

function mostrarEstado() {
    let ahora = new Date();
    let dia = ahora.getDay();
    let hora = ahora.getHours();
    let aviso = document.getElementById("estado-secretaria");

    if (dia >= 1 && dia <= 5 && hora >= 10 && hora < 13) {
        aviso.className = "aviso aviso--exito";
        aviso.innerHTML = "<p><strong>Ahora está abierta.</strong> Secretaría atiende de lunes a viernes, de 10:00 a 13:00.</p>";
    } else {
        aviso.className = "aviso aviso--atencion";
        aviso.innerHTML = "<p><strong>Ahora está cerrada.</strong> Secretaría atiende de lunes a viernes, de 10:00 a 13:00.</p>";
    }
}

function calcularCertificado() {
    let valor = document.getElementById("fecha-solicitud").value;
    let error = document.getElementById("error-fecha");
    let campo = document.getElementById("campo-fecha");
    let resultado = document.getElementById("resultado-certificado");

    // el input date devuelve "aaaa-mm-dd"
    if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
        error.textContent = "Elige una fecha.";
        campo.className = "campo con-error";
        resultado.className = "aviso aviso--exito mt-3 oculto";
        return;
    }
    error.textContent = "";
    campo.className = "campo";

    let partes = valor.split("-");
    let fecha = new Date(partes[0], partes[1] - 1, partes[2]);

    // sumo días saltándome los sábados (6) y domingos (0)
    let contados = 0;
    while (contados < DIAS_CERTIFICADO) {
        fecha.setDate(fecha.getDate() + 1);
        if (fecha.getDay() != 0 && fecha.getDay() != 6) {
            contados++;
        }
    }

    let dias = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
    resultado.innerHTML = "<p>Tu certificado debería estar listo a partir del <strong>" + dias[fecha.getDay()] + " " +
        fecha.toLocaleDateString("es-ES") + "</strong>. Los festivos no están contados.</p>";
    resultado.className = "aviso aviso--exito mt-3";
}

// Devuelve la fecha como "aaaa-mm-dd" para el input type="date"
function fechaParaInput(fecha) {
    let mes = fecha.getMonth() + 1;
    let dia = fecha.getDate();
    if (mes < 10) {
        mes = "0" + mes;
    }
    if (dia < 10) {
        dia = "0" + dia;
    }
    return fecha.getFullYear() + "-" + mes + "-" + dia;
}
