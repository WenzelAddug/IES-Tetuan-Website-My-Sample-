// Enseñanzas: filtra la tabla de ciclos por familia profesional
// Wenzel Addug - 2º DAW

let familias = ["todas", "informatica", "administracion", "turismo"];

function iniciarPagina() {
    // a cada botón le asigno su función de filtrar
    for (let i = 0; i < familias.length; i++) {
        let boton = document.getElementById("filtro-" + familias[i]);
        boton.onclick = function () {
            filtrar(familias[i]);
        };
    }
}

function filtrar(familia) {
    let filas = document.getElementById("tabla-ciclos").getElementsByTagName("tbody")[0].getElementsByTagName("tr");
    let visibles = 0;

    for (let i = 0; i < filas.length; i++) {
        // cada fila tiene la clase "fila-informatica", "fila-turismo"...
        if (familia == "todas" || filas[i].className == "fila-" + familia) {
            filas[i].style.display = "";
            visibles++;
        } else {
            filas[i].style.display = "none";
        }
    }

    // marco el botón activo
    for (let i = 0; i < familias.length; i++) {
        let boton = document.getElementById("filtro-" + familias[i]);
        if (familias[i] == familia) {
            boton.className = "filtro activo";
        } else {
            boton.className = "filtro";
        }
    }

    document.getElementById("contador-ciclos").textContent = "Se muestran " + visibles + " de " + filas.length + " ciclos.";
}
