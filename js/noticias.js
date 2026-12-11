// Página de noticias: lista completa y filtro por categoría
// Wenzel Addug - 2º DAW

function iniciarPagina() {
    rellenarCategorias();
    pintarNoticias("todas");

    let select = document.getElementById("filtro-categoria");
    select.onchange = function () {
        pintarNoticias(select.value);
    };
}

// Saco las categorías sin repetir con un Set y las meto en el select
function rellenarCategorias() {
    let categorias = new Set();
    for (let i = 0; i < noticias.length; i++) {
        categorias.add(noticias[i].categoria);
    }

    let select = document.getElementById("filtro-categoria");
    let html = '<option value="todas">Todas las categorías</option>';
    for (let categoria of categorias) {
        html += '<option value="' + categoria + '">' + categoria + '</option>';
    }
    select.innerHTML = html;
}

function pintarNoticias(categoria) {
    let html = "";
    let contador = 0;

    for (let i = 0; i < noticias.length; i++) {
        if (categoria == "todas" || noticias[i].categoria == categoria) {
            html += noticias[i].tarjeta("col-t-6 col-e-4");
            contador++;
        }
    }

    document.getElementById("lista-noticias").innerHTML = html;

    let texto;
    if (contador == 1) {
        texto = "1 noticia";
    } else {
        texto = contador + " noticias";
    }
    document.getElementById("total-noticias").textContent = texto;
}
