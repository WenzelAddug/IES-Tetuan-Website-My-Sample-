// Datos de las noticias. Cada noticia es un objeto de la clase Noticia (UT5).
// Wenzel Addug - 2º DAW

class Noticia {
    constructor(titulo, fecha, categoria, resumen, enlace) {
        this.titulo = titulo;
        this.fecha = fecha; // objeto Date
        this.categoria = categoria;
        this.resumen = resumen;
        this.enlace = enlace; // publicación de Instagram ("" si no hay)
    }

    // Devuelve la fecha escrita en español, por ejemplo "4 de diciembre de 2026"
    fechaTexto() {
        let meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
            "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
        return this.fecha.getDate() + " de " + meses[this.fecha.getMonth()] + " de " + this.fecha.getFullYear();
    }

    // Pie de la tarjeta con el enlace a Instagram, si lo tiene
    pie() {
        if (this.enlace == "") {
            return "";
        }
        return '<a class="tarjeta__pie" href="' + this.enlace + '"><i class="fa-brands fa-instagram" aria-hidden="true"></i> Ver en Instagram</a>';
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
            this.pie() +
            '</article>' +
            '</div>';
    }
}

// Ojo: en new Date(año, mes, día) los meses empiezan en 0 (11 = diciembre)
let noticias = new Array();
const IG = "https://www.instagram.com/reel/";
// Publicaciones de @iestetuan (de la más nueva a la más vieja)
noticias.push(new Noticia("XII entrega de premios del concurso de vídeos sobre Derechos Humanos", new Date(2026, 11, 10), "Concursos",
    "Celebramos en el instituto la duodécima edición de la entrega de premios. Enhorabuena a los ganadores y gracias a todos por participar.",
    IG + "DgzY1ljoUoU/"));
noticias.push(new Noticia("Diseña la tarjeta de Navidad del instituto", new Date(2026, 11, 4), "Concursos",
    "Participa diseñando la tarjeta con la que el IES Tetuán felicitará la Navidad, el Año Nuevo o las dos cosas. Envía tu diseño antes del 13 de diciembre.",
    IG + "DghWbBcMHCP/"));
noticias.push(new Noticia("Dinámicas de grupo con Empresas en Acción", new Date(2026, 11, 1), "Emprendimiento",
    "Los alumnos de 2º de Gestión Administrativa hicieron dinámicas de grupo con alumnos del IES Tomás y Valiente y del IES Clara del Rey.",
    IG + "DgaPuzkI15u/"));
noticias.push(new Noticia("Jornadas Erasmus de Educación Superior", new Date(2026, 10, 28), "Erasmus+",
    "Nuestra coordinadora Erasmus asistió a las jornadas donde se presentaron las novedades del proyecto 2027 y se entregaron los premios de buenas prácticas.",
    IG + "DgSHZEfIhUP/"));
noticias.push(new Noticia("Taller en el Centro de Rescate de Primates Rainfer", new Date(2026, 10, 27), "Salidas",
    "Los alumnos de 1º y 2º de Grado Básico, con los de 1º de Guía, Información y Asistencia Turísticas, hicieron un taller en el centro de rescate.",
    IG + "DgPwBdnIEGC/"));
noticias.push(new Noticia("Evento Zurich Alumni", new Date(2026, 10, 26), "Empresas",
    "Los alumnos de Administración y Finanzas con formación en seguros conocieron a agentes de Zurich en el evento Zurich Alumni.",
    IG + "DgOEiFNoT19/"));
noticias.push(new Noticia("Sabores de Tetuán: un mundo en cada bocado", new Date(2026, 10, 6), "Actividades",
    "Una actividad para descubrir la riqueza culinaria del barrio: cada plato es una mezcla de culturas, tradición y sabor.",
    ""));
noticias.push(new Noticia("La Básica en red", new Date(2026, 10, 6), "Grado Básico",
    "El encuentro anual de la red de profesionales de Grado Básico, en CaixaForum Madrid.",
    ""));
