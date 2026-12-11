// Workflow de mi framework con Gulp (temas 3 y 5 del curso de OpenWebinars)
//
//   BORRAR -> GENERAR CSS + GENERAR DOCS (en paralelo) -> MOVER
//
// Origen: scss/ js/ img/ vendors/ index.html paginas/   ->   Resultado: dist/

const { src, dest, series, parallel, watch } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const del = require("del");
const sassdoc = require("sassdoc");

// 1. BORRAR el contenido de la carpeta destino
function borrar() {
    return del(["dist"]);
}

// 2. GENERAR la hoja de estilos a partir de los .scss
function generar_css() {
    return src("scss/estilos.scss")
        .pipe(sass({ outputStyle: "expanded", silenceDeprecations: ["import", "global-builtin", "color-functions"] }).on("error", sass.logError))
        .pipe(dest("dist/css"));
}

// 3. GENERAR la documentación del framework con SassDoc
function generar_docs() {
    return src("scss/**/*.scss").pipe(sassdoc({ dest: "dist/docs" }));
}

// 4. MOVER el resto de ficheros a la carpeta destino
function mover_html() {
    return src("index.html").pipe(dest("dist"));
}

// El resto de páginas van en su carpeta
function mover_paginas() {
    return src("paginas/*.html").pipe(dest("dist/paginas"));
}

function mover_js() {
    return src("js/*.js").pipe(dest("dist/js"));
}

function mover_img() {
    return src("img/**/*", { encoding: false }).pipe(dest("dist/img"));
}

// El PHP del formulario (en GitHub Pages no se ejecuta, pero sí con XAMPP)
function mover_php() {
    return src("servidor/**/*").pipe(dest("dist/servidor"));
}

// FontAwesome (el css y las fuentes)
// XML, XSD y XSLT de Lenguajes de Marcas (el navegador aplica el XSLT)
function mover_xml() {
    return src("xml/*").pipe(dest("dist/xml"));
}

function mover_iconos_css() {
    return src("node_modules/@fortawesome/fontawesome-free/css/all.min.css").pipe(dest("dist/vendors/fontawesome/css"));
}

function mover_iconos_fuentes() {
    return src("node_modules/@fortawesome/fontawesome-free/webfonts/*", { encoding: false }).pipe(dest("dist/vendors/fontawesome/webfonts"));
}

const mover = parallel(mover_html, mover_paginas, mover_js, mover_img, mover_php, mover_xml, mover_iconos_css, mover_iconos_fuentes);

// 5. SUBIR: lo hace GitHub Actions (.github/workflows/pages.yml) al hacer push a main

// Vigilar los cambios mientras trabajo
function vigilar() {
    watch("scss/**/*.scss", generar_css);
    watch("index.html", mover_html);
    watch("paginas/*.html", mover_paginas);
    watch("js/*.js", mover_js);
}

exports.borrar = borrar;
exports.generar_css = generar_css;
exports.generar_docs = generar_docs;
exports.mover = mover;
exports.vigilar = vigilar;
exports.default = series(borrar, parallel(generar_css, generar_docs), mover);
