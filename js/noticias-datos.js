// Datos de las noticias. Cada noticia es un objeto de la clase Noticia (UT5).
// Wenzel Addug - 2º DAW

// Las páginas de la carpeta paginas/ tienen que subir un nivel para llegar a img/
function rutaRaiz() {
    if (window.location.pathname.indexOf("/paginas/") != -1) {
        return "../";
    }
    return "";
}

class Noticia {
    constructor(titulo, fecha, categoria, resumen, enlace, foto) {
        this.titulo = titulo;
        this.fecha = fecha; // objeto Date
        this.categoria = categoria;
        this.resumen = resumen;
        this.enlace = enlace; // publicación de Instagram
        this.foto = foto; // imagen de la publicación (carpeta img/noticias)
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
        return '<a class="tarjeta__pie" href="' + this.enlace + '" target="_blank" rel="noopener"><i class="fa-brands fa-instagram" aria-hidden="true"></i> Ver en Instagram</a>';
    }

    // Devuelve el HTML de la tarjeta de la noticia
    tarjeta(columnas) {
        return '<div class="' + columnas + '">' +
            '<article class="tarjeta">' +
            '<img class="tarjeta__foto" src="' + rutaRaiz() + 'img/noticias/' + this.foto + '" alt="" loading="lazy">' +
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

// Añade una noticia al array (así no repito "new Noticia" cada vez)
function nueva(titulo, anio, mes, dia, categoria, resumen, codigo, foto) {
    noticias.push(new Noticia(titulo, new Date(anio, mes - 1, dia), categoria, resumen, IG + codigo + "/", foto));
}

// Publicaciones de @iestetuan, de la más nueva a la más vieja (mes de 1 a 12)
nueva("XII entrega de premios del concurso de vídeos sobre Derechos Humanos", 2026, 12, 10, "Concursos",
    "Celebramos en el instituto la duodécima edición de la entrega de premios. Enhorabuena a los ganadores y gracias a todos por participar.",
    "DgzY1ljoUoU", "post-00.jpg");
nueva("Diseña la tarjeta de Navidad del instituto", 2026, 12, 4, "Concursos",
    "Participa diseñando la tarjeta con la que el IES Tetuán felicitará la Navidad, el Año Nuevo o las dos cosas. Envía tu diseño antes del 13 de diciembre.",
    "DghWbBcMHCP", "post-01.jpg");
nueva("Dinámicas de grupo con Empresas en Acción", 2026, 12, 1, "Emprendimiento",
    "Los alumnos de 2º de Gestión Administrativa hicieron dinámicas de grupo con alumnos del IES Tomás y Valiente y del IES Clara del Rey.",
    "DgaPuzkI15u", "post-02.jpg");
nueva("Jornadas Erasmus de Educación Superior", 2026, 11, 28, "Erasmus+",
    "Nuestra coordinadora Erasmus asistió a las jornadas donde se presentaron las novedades del proyecto 2027 y se entregaron los premios de buenas prácticas.",
    "DgSHZEfIhUP", "post-03.jpg");
nueva("Taller en el Centro de Rescate de Primates Rainfer", 2026, 11, 27, "Salidas",
    "Los alumnos de 1º y 2º de Grado Básico, con los de 1º de Guía, Información y Asistencia Turísticas, hicieron un taller en el centro de rescate.",
    "DgPwBdnIEGC", "post-04.jpg");
nueva("Evento Zurich Alumni", 2026, 11, 26, "Empresas",
    "Los alumnos de Administración y Finanzas con formación en seguros conocieron a agentes de Zurich en el evento Zurich Alumni.",
    "DgOEiFNoT19", "post-05.jpg");
nueva("Visita de profesores de Odense (Dinamarca)", 2026, 11, 21, "Erasmus+",
    "Recibimos a Signe y Stefan, compañeros de la escuela Syddansk Erhvervsskole de Odense.",
    "DgAeMpOotV7", "post-06.jpg");
nueva("Sabores de Tetuán: un mundo en cada bocado", 2026, 11, 6, "Turismo",
    "Los alumnos de 2º de Guía, Información y Asistencia Turísticas nos acercaron a la riqueza gastronómica del distrito de Tetuán.",
    "DfaNDC7o7cb", "post-07.jpg");
nueva("La Básica en Red", 2026, 11, 6, "Grado Básico",
    "Las profesoras Leticia Riaza y Ángela Cases acudieron a La Básica en Red, el congreso nacional de los centros que imparten Grado Básico, en CaixaForum Madrid.",
    "DfaJQG9I518", "post-08.jpg");
nueva("Reconocimiento a Administración y Finanzas", 2026, 10, 27, "Premios",
    "El centro ha recibido un reconocimiento por los resultados y la inserción laboral del alumnado del ciclo de Administración y Finanzas.",
    "DfAR73GIv0O", "post-11.jpg");
nueva("Premio al ciclo de Administración y Finanzas con seguros", 2026, 10, 26, "Premios",
    "Han premiado nuestro ciclo de Administración y Finanzas con formación en seguros por su gran índice de empleabilidad.",
    "De-ATQNoebG", "post-12.jpg");
nueva("Visita al campus de Madrid in Game", 2026, 10, 25, "Salidas",
    "El alumnado de 1º y 2º de Informática de Oficina visitó el campus de Madrid in Game y descubrió las últimas tendencias del sector.",
    "De6bTYTIcT1", "post-13.jpg");
nueva("Gestión emocional a través del juego y el deporte", 2026, 10, 22, "Actividades",
    "El alumnado de 2º de Informática de Oficina disfrutó de la primera actividad de gestión emocional a través del juego y del deporte.",
    "DezwLi5oSdm", "post-14.jpg");
nueva("Visita a las oficinas de turismo", 2026, 10, 14, "Turismo",
    "El alumnado de 2º de Guía, Información y Asistencia Turísticas visitó las oficinas de turismo de la Comunidad de Madrid y de Castilla-La Mancha.",
    "Dee_jneoBjh", "post-15.jpg");
nueva("Visita a los hoteles Thompson y Hyatt Centric", 2026, 10, 9, "Turismo",
    "Los alumnos de 2º de GIAT conocieron las instalaciones de los hoteles Thompson y Hyatt Centric en Madrid.",
    "DeRuD5tISe9", "post-16.jpg");
nueva("KPMG Objetivo Empleo", 2026, 10, 7, "Empresas",
    "Nuestros alumnos de Informática y Administración participaron en la XIV edición de KPMG Objetivo Empleo.",
    "DeNOXLJo-Iy", "post-17.jpg");
