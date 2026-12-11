// Contacto: valida el formulario antes de enviarlo con expresiones regulares (UT6)
// Los nombres de los campos son los mismos que lee servidor/contacto.php
// Wenzel Addug - 2º DAW

const MAX_MENSAJE = 1000;
const MIN_MENSAJE = 10;

function iniciarPagina() {
    let formulario = document.getElementById("form-contacto");
    let mensaje = document.getElementById("mensaje");

    // contador de caracteres del mensaje
    mensaje.oninput = function () {
        document.getElementById("contador-mensaje").textContent = mensaje.value.length;
    };

    formulario.onsubmit = function () {
        let errores = validar();
        let resumen = document.getElementById("resumen-errores");

        if (errores > 0) {
            resumen.innerHTML = "<p>Revisa el formulario: hay " + errores + (errores == 1 ? " campo" : " campos") + " con errores.</p>";
            resumen.className = "aviso aviso--error";
            return false; // no se envía
        }
        resumen.className = "aviso aviso--error oculto";

        // En GitHub Pages (o abriendo el archivo) no hay PHP, así que no lo envío
        if (location.protocol == "file:" || location.hostname.indexOf("github.io") != -1) {
            let enviado = document.getElementById("mensaje-enviado");
            enviado.innerHTML = "<p><strong>Formulario correcto.</strong> Esta versión de la web es estática y no envía el mensaje. Con XAMPP se envía a <code>servidor/contacto.php</code>.</p>";
            enviado.className = "aviso aviso--exito";
            return false;
        }
        return true;
    };
}

// Devuelve el número de campos con error y escribe los mensajes
function validar() {
    let errores = 0;

    let nombre = document.getElementById("nombre").value.trim();
    if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{3,80}$/.test(nombre)) {
        marcar("nombre", "Escribe tu nombre (solo letras, mínimo 3).");
        errores++;
    } else {
        limpiar("nombre");
    }

    let email = document.getElementById("email").value.trim();
    if (!/^[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}$/i.test(email)) {
        marcar("email", "Escribe un correo válido, por ejemplo nombre@correo.es.");
        errores++;
    } else {
        limpiar("email");
    }

    // teléfono opcional: si lo escribe, 9 cifras que empiecen por 6, 7, 8 o 9
    let telefono = document.getElementById("telefono").value.replace(/\s/g, "");
    if (telefono != "" && !/^[6-9]\d{8}$/.test(telefono)) {
        marcar("telefono", "El teléfono tiene que tener 9 cifras.");
        errores++;
    } else {
        limpiar("telefono");
    }

    let asunto = document.getElementById("asunto");
    if (asunto.selectedIndex == 0) {
        marcar("asunto", "Elige un asunto.");
        errores++;
    } else {
        limpiar("asunto");
    }

    let mensaje = document.getElementById("mensaje").value.trim();
    if (mensaje.length < MIN_MENSAJE || mensaje.length > MAX_MENSAJE) {
        marcar("mensaje", "El mensaje tiene que tener entre " + MIN_MENSAJE + " y " + MAX_MENSAJE + " caracteres.");
        errores++;
    } else {
        limpiar("mensaje");
    }

    if (!document.getElementById("privacidad").checked) {
        marcar("privacidad", "Tienes que aceptar el uso de tus datos.");
        errores++;
    } else {
        limpiar("privacidad");
    }

    return errores;
}

function marcar(campo, texto) {
    document.getElementById("error-" + campo).textContent = texto;
    document.getElementById("campo-" + campo).className = document.getElementById("campo-" + campo).className.replace(" con-error", "") + " con-error";
}

function limpiar(campo) {
    document.getElementById("error-" + campo).textContent = "";
    document.getElementById("campo-" + campo).className = document.getElementById("campo-" + campo).className.replace(" con-error", "");
}
