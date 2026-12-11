// Datos de las noticias. Cada noticia es un objeto de la clase Noticia (UT5).
// Wenzel Addug - 2º DAW

class Noticia {
    constructor(titulo, fecha, categoria, resumen) {
        this.titulo = titulo;
        this.fecha = fecha; // objeto Date
        this.categoria = categoria;
        this.resumen = resumen;
    }

    // Devuelve la fecha escrita en español, por ejemplo "4 de diciembre de 2026"
    fechaTexto() {
        let meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
            "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
        return this.fecha.getDate() + " de " + meses[this.fecha.getMonth()] + " de " + this.fecha.getFullYear();
    }

    // Devuelve el HTML de la tarjeta de la noticia
    tarjeta(columnas) {
        return '<div class="' + columnas + '">' +
            '<article class="tarjeta">' +
            '<div class="tarjeta__cuerpo">' +
            '<span class="tarjeta__etiqueta">' + this.categoria + '</span>' +
            '<h3 class="tarjeta__titulo">' + this.titulo + '</h3>' +
            '<time class="tarjeta__fecha">' + this.fechaTexto() + '</time>' +
            '<p>' + this.resumen + '</p>' +
            '</div>' +
            '</article>' +
            '</div>';
    }
}

// Ojo: en new Date(año, mes, día) los meses empiezan en 0 (11 = diciembre)
let noticias = new Array();
noticias.push(new Noticia("Concurso de christmas", new Date(2026, 11, 1), "Concursos",
    "Diseña la felicitación de Navidad del instituto. Los trabajos se pueden entregar hasta el 13 de diciembre."));
noticias.push(new Noticia("Entrega de premios del concurso de vídeos sobre derechos humanos", new Date(2026, 10, 27), "Concursos",
    "El alumnado ganador recogió sus premios en un acto en el salón de actos."));
noticias.push(new Noticia("Dinámica de grupo de Empresas en Acción", new Date(2026, 10, 20), "Emprendimiento",
    "Una mañana de dinámicas de grupo para trabajar en equipo y preparar los proyectos de empresa."));
noticias.push(new Noticia("Jornada Erasmus+", new Date(2026, 10, 13), "Erasmus+",
    "Alumnos y profesores que han hecho movilidades contaron su experiencia en Europa."));
noticias.push(new Noticia("Grado Básico visita un centro de rescate de primates", new Date(2026, 10, 6), "Salidas",
    "El grupo de Grado Básico participó en un taller sobre el cuidado y la protección de los animales."));
noticias.push(new Noticia("Visita de Zurich Alumni", new Date(2026, 9, 30), "Empresas",
    "Antiguos alumnos que trabajan en la aseguradora hablaron con el grupo de Administración y Finanzas."));
