// Menú principal: botón del móvil y submenús desplegables
// Wenzel Addug - 2º DAW

window.onload = function () {
    iniciarMenu();
    iniciarSubmenus();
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

// Cada botón "menu__desplegar" abre el submenú que indica aria-controls
function iniciarSubmenus() {
    let botones = document.getElementsByClassName("menu__desplegar");

    for (let i = 0; i < botones.length; i++) {
        botones[i].onclick = function () {
            let abierto = this.getAttribute("aria-expanded") == "true";
            cerrarSubmenus();
            if (!abierto) {
                abrirSubmenu(this);
            }
        };
    }

    // La tecla Escape cierra los submenús
    document.onkeydown = function (evento) {
        if (evento.key == "Escape") {
            cerrarSubmenus();
        }
    };
}

function abrirSubmenu(boton) {
    let submenu = document.getElementById(boton.getAttribute("aria-controls"));
    submenu.className = submenu.className + " abierto";
    boton.setAttribute("aria-expanded", "true");
}

function cerrarSubmenus() {
    let botones = document.getElementsByClassName("menu__desplegar");

    for (let i = 0; i < botones.length; i++) {
        let submenu = document.getElementById(botones[i].getAttribute("aria-controls"));
        submenu.className = submenu.className.replace(" abierto", "");
        botones[i].setAttribute("aria-expanded", "false");
    }
}
