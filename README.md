# IES Tetuán de las Victorias · mi versión

Web del IES Tetuán de las Victorias hecha para 2º DAW con **mi propio framework Sass**, un **workflow de Gulp** y la documentación generada con **SassDoc**. Los datos del centro salen de la web oficial ([new.iestetuan.es](https://new.iestetuan.es/)). No es la web oficial del instituto.

## Páginas

| Página | Qué tiene |
| --- | --- |
| `index.html` | Portada, accesos rápidos, familias, cifras, noticias, destacados y empresas colaboradoras |
| `centro.html` | Historia, valores, premios, proyectos y ubicación (Google Maps) |
| `ensenanzas.html` | Tabla de los 9 ciclos con filtro por familia |
| `secretaria.html` | Horario, certificados (con calculadora de fecha), trámites |
| `noticias.html` | Noticias con filtro por categoría |
| `contacto.html` | Formulario validado con JavaScript y procesado con PHP |

## Cómo se compila

```bash
npm install
npx gulp          # borrar -> generar css + docs (en paralelo) -> mover
npx gulp vigilar  # recompila mientras trabajo
```

El resultado queda en `dist/` (abre `dist/index.html`). Al hacer push a `main`, GitHub Actions compila y publica `dist/` en GitHub Pages (el paso **subir** del workflow).

## Estructura (framework del tema 5)

```
scss/      parciales del framework      ->  dist/css/estilos.css
           (SassDoc)                    ->  dist/docs/
js/        JavaScript de cada página    ->  dist/js/
img/       logotipo, favicon y logos de las empresas colaboradoras ->  dist/img/
vendors/   normalize.css (reseteo)      ->  dentro de estilos.css
           FontAwesome (npm)            ->  dist/vendors/fontawesome/
servidor/  PHP del formulario           ->  dist/servidor/
```

Partes del framework: reseteo, FontAwesome, elementos generales (`_base`), layout de 12 columnas, tablas, listas, imágenes, formularios y menú. Además: botones, tarjetas, avisos, cabecera, portada, pie y utilidades.

## Sass que uso (temas SASS I–V)

- Comentarios `//` y `///` (SassDoc), anidamiento, selector padre `&`, propiedades anidadas (`font: { family: ...; }`).
- Tipos de datos: números con unidades, strings, colores HSL, listas, **mapas**, **booleanos** (`$con-sombras`) y **null** (borde opcional en el mixin `caja`).
- Variables y `@import` de parciales; `@import url()` con interpolación para Google Fonts.
- `@media` anidado con variables (`@media #{$medio} and (min-width: $tablet)`).
- `@extend` con placeholders (`%boton`, `%campo`).
- `@debug`, `@warn` y `@error`.
- `@keyframes` para la cinta de empresas colaboradoras (se para con `prefers-reduced-motion`).
- Mixins con parámetros y valores por defecto (`transformar`, `sombra`, `caja`, `subrayado`...).
- `@if / @else if / @else`, `@for` (columnas y márgenes), `@each` con listas y mapas (familias, avisos, botones, títulos), `@while` con `nth()` (cabeceras de la tabla).
- Funciones propias con prefijo `wa-` (`wa-espacio`, `wa-columna`, `wa-texto-sobre`, `wa-suave`, `wa-rem`) y funciones de Sass (`darken`, `mix`, `rgba`, `lightness`, `map-get`, `math.div`).

## JavaScript (DWEC)

Funciones, arrays, `Set`, clases (`Noticia`), `Date`, expresiones regulares para validar, BOM (`window.onload`, `location`) y DOM (`getElementById`, `getElementsByTagName`, `innerHTML`, `className`, `style`, eventos `onclick` / `onsubmit`).

## PHP (DWES)

`servidor/contacto.php` recibe el formulario: `filter_input`, validación con `preg_match` y `filter_var`, clase `Mensaje`, sesiones para no enviar mensajes seguidos, PDO con consulta preparada y `htmlspecialchars`. Para probarlo con XAMPP importa `servidor/sql/ies_tetuan.sql` y cambia los datos de `servidor/conexion.php`. En GitHub Pages no hay PHP, así que allí el formulario solo se valida.

> Las noticias salen de las publicaciones de Instagram del centro (@iestetuan) y enlazan a ellas.

Hecho por Wenzel Addug · 2º DAW · curso 2026/27
