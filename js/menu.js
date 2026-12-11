// Menú del móvil: abre y cierra la lista al pulsar el botón
// Wenzel Addug - 2º DAW

window.onload = function () {
    iniciarMenu();
    // si la página tiene su propio código, lo arranco aquí también
    if (typeof iniciarPagina == "function") {
        iniciarPagina();
    }
};

function iniciarMenu() {
    let boton = document.getElementById("boton-menu");
    let lista = document.getElementById("lista-menu");

    boton.onclick = function () {
        if (lista.className.indexOf("abierto") == -1) {
            lista.className = "menu__lista abierto";
            boton.setAttribute("aria-expanded", "true");
        } else {
            lista.className = "menu__lista";
            boton.setAttribute("aria-expanded", "false");
        }
    };
}
