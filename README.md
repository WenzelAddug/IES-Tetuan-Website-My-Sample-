# IES Tetuán de las Victorias · mi versión

Web del IES Tetuán de las Victorias hecha para 2º DAW con **mi propio framework Sass**, un **workflow de Gulp** y la documentación generada con **SassDoc**. Los datos del centro salen de la web oficial ([new.iestetuan.es](https://new.iestetuan.es/)). No es la web oficial del instituto.

**Ver la web:** [wenzeladdug.github.io/IES-Tetuan-Website-My-Sample-](https://wenzeladdug.github.io/IES-Tetuan-Website-My-Sample-/)

> **Proyecto en marcha:** poco a poco iré añadiendo o cambiando cosas según lo que vayamos aprendiendo en clase día a día.

## Páginas

| Página | Qué tiene |
| --- | --- |
| `index.html` | Portada, accesos rápidos, familias, cifras, noticias, destacados y empresas colaboradoras |
| `paginas/centro.html` | Historia, valores, premios, proyectos y ubicación (Google Maps) |
| `paginas/ensenanzas.html` | Tabla de los 9 ciclos con filtro por familia |
| `paginas/secretaria.html` | Horario, certificados (con calculadora de fecha), trámites |
| `paginas/noticias.html` | Noticias con filtro por categoría |
| `paginas/contacto.html` | Formulario validado con JavaScript y procesado con PHP |

La portada (`index.html`) está en la raíz y el resto de páginas en la carpeta `paginas/`. El menú tiene los mismos desplegables que la web oficial. Cada página copia el texto, las fotos y los PDF de su página en new.iestetuan.es:

| Menú | Páginas |
| --- | --- |
| Sobre nosotros | `historia`, `valores`, `informacion-contacto`, `localizacion`, `premios`, `certificaciones`, `videos-fotos`, `documentos` (+ decálogo en PDF) |
| Organización | `direccion`, `horario-escolar`, `aulas-grupos`, `calendario-examenes`, `fol`, `idiomas`, `administracion-gestion`, `informatica-comunicaciones`, `hosteleria-turismo`, `orientacion`, `novedades`, `aula-emprendimiento`, `bolsa-empleo` |
| Enseñanzas | una página por ciclo con su plan de estudios: `ciclo-daw`, `ciclo-dam`, `ciclo-asir`, `ciclo-smr`, `ciclo-io`, `ciclo-afes`, `ciclo-ga`, `ciclo-avge`, `ciclo-giat` |
| Secretaría | `tramites`, `admision`, `matriculacion`, `titulos`, `convalidaciones` |
| Proyectos | `sostenibilidad`, `espacio-escucha`, `tetuanteca`, `aws-academy` |
| Erasmus+ | `erasmus` |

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
img/       logotipo, logos de empresas y fotos (centro/, ciclos/, departamentos/, proyectos/) ->  dist/img/
vendors/   normalize.css (reseteo)      ->  dentro de estilos.css
           FontAwesome (npm)            ->  dist/vendors/fontawesome/
servidor/  PHP del formulario           ->  dist/servidor/
```

Partes del framework: reseteo, FontAwesome, elementos generales (`_base`), layout de 12 columnas, tablas, listas, imágenes, formularios y menú. Además: botones, tarjetas, avisos, cabecera, portada, colaboradoras, páginas interiores (`_paginas`: galerías, listas de PDF, empresas y menú lateral), pie y utilidades.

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

`menu.js` abre el menú del móvil y los submenús desplegables (`getElementsByClassName`, `aria-expanded`, `onkeydown` para cerrar con Escape). En el escritorio los submenús también se abren con `:hover` y `:focus-within`, así funcionan sin JavaScript.

## Lo de 1º DAW

El proyecto también usa lo que aprendí en primero, con los datos reales del centro:

| Módulo de 1º | Carpeta | Qué hay |
| --- | --- | --- |
| Bases de Datos (MySQL) | `bd/` | `01_esquema.sql` (tablas, claves, `CHECK`, N:M), `02_datos.sql` (3 familias, 9 ciclos, 53 módulos de ASIR/DAM/DAW y 131 empresas), `03_consultas.sql` (JOIN, GROUP BY, HAVING, subconsultas, vistas), `04_programacion.sql` (función, procedimientos con cursor y `SIGNAL`, triggers de auditoría), `05_usuarios.sql` (usuarios y `GRANT`) |
| Programación (Java) | `java/gestor-tetuan/` | Menú de consola con clases (`Ciclo`, `Modulo`, `Empresa`, enum `Grado`), `ArrayList`, interfaces `Comparable`, excepciones, JDBC con `PreparedStatement` y `CallableStatement` (patrón DAO) |
| Entornos de Desarrollo | `java/gestor-tetuan/src/test/` | Proyecto Maven y 31 pruebas con JUnit 5 (también parametrizadas) |
| Lenguajes de Marcas | `xml/` | `ciclos.xml` (lo genera el programa en Java), `ciclos.xsd` (tipos, patrones, enumeraciones, `unique`) y `ciclos.xsl` (XSLT con `key`, `sort`, `choose`, `sum`) que da la página `paginas/ciclos-xml.html` |
| Sistemas Informáticos (Bash) | `scripts/` | `instalar-bd.sh` (crea la base de datos) y `copia-seguridad.sh` (copia con `mysqldump`, comprimida, con log y borrado de copias antiguas; se puede poner en `cron`) |

```bash
./scripts/instalar-bd.sh root            # crea tetuan_centro
cd java/gestor-tetuan
mvn test                                 # pruebas JUnit
mvn compile exec:java                    # menú (datos de conexión en src/main/resources/bd.properties)
xsltproc xml/ciclos.xsl xml/ciclos.xml > paginas/ciclos-xml.html   # desde la raíz, si cambias el XML
```

Chrome ya no aplica XSLT al abrir un XML, por eso la página `paginas/ciclos-xml.html` se genera con `xsltproc` y se sube hecha.

## PHP (DWES)

`servidor/contacto.php` recibe el formulario: `filter_input`, validación con `preg_match` y `filter_var`, clase `Mensaje`, sesiones para no enviar mensajes seguidos, PDO con consulta preparada y `htmlspecialchars`. Para probarlo con XAMPP importa `servidor/sql/ies_tetuan.sql` y cambia los datos de `servidor/conexion.php`. En GitHub Pages no hay PHP, así que allí el formulario solo se valida.

> Las noticias salen de las publicaciones de Instagram del centro (@iestetuan) y enlazan a ellas.

Hecho por Wenzel Addug · 1º y 2º DAW · curso 2026/27
