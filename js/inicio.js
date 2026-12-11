// Portada: fecha de hoy, si Secretaría está abierta y las últimas noticias
// Wenzel Addug - 2º DAW

function iniciarPagina() {
    escribirHoy();
    calcularAnios();
    pintarUltimasNoticias();
}

// Escribe la fecha de hoy y si Secretaría está abierta ahora (L-V de 10 a 13)
function escribirHoy() {
    let hoy = new Date();
    let dias = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
    let meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
        "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

    let texto = "Hoy es " + dias[hoy.getDay()] + ", " + hoy.getDate() + " de " + meses[hoy.getMonth()] + ". ";

    if (secretariaAbierta(hoy)) {
        texto += "Secretaría está abierta hasta las 13:00.";
    } else {
        texto += "Secretaría está cerrada ahora. Abre de lunes a viernes, de 10:00 a 13:00.";
    }

    document.getElementById("hoy").innerHTML = '<i class="fa-solid fa-calendar-day" aria-hidden="true"></i>' + texto;
}

// Devuelve true si la fecha cae de lunes a viernes entre las 10:00 y las 13:00
function secretariaAbierta(fecha) {
    let dia = fecha.getDay();
    let hora = fecha.getHours();
    return dia >= 1 && dia <= 5 && hora >= 10 && hora < 13;
}

// Años desde la fundación (13 de octubre de 1933)
function calcularAnios() {
    let hoy = new Date();
    let anios = hoy.getFullYear() - 1933;
    // si todavía no ha llegado el 13 de octubre, le quito uno
    if (hoy.getMonth() < 9 || (hoy.getMonth() == 9 && hoy.getDate() < 13)) {
        anios--;
    }
    document.getElementById("cifra-anios").textContent = anios;
}

// Las tres noticias más recientes (el array ya está ordenado de nueva a vieja)
function pintarUltimasNoticias() {
    let html = "";
    for (let i = 0; i < 3 && i < noticias.length; i++) {
        html += noticias[i].tarjeta("col-t-4");
    }
    document.getElementById("ultimas-noticias").innerHTML = html;
}
