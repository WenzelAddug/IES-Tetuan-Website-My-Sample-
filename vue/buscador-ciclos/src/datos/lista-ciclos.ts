// Los 9 ciclos del centro (los mismos datos que xml/ciclos.xml y la base de datos de bd/).
// Solo ASIR, DAM y DAW tienen los módulos puestos, como en el XML.

import { Ciclo, Modulo } from "./ciclos";

export const ciclos: Ciclo[] = [
    new Ciclo("ASIR", "Administración de Sistemas Informáticos en Red", "Superior", "Informática y Comunicaciones", 2000, 500, "ciclo-asir", [
        new Modulo("0371", "Fundamentos de hardware", 1, 105),
        new Modulo("0372", "Gestión de bases de datos", 1, 200),
        new Modulo("0369", "Implantación de sistemas operativos", 1, 245),
        new Modulo("0373", "Lenguajes de marcas y sistemas de gestión de información", 1, 110),
        new Modulo("0370", "Planificación y administración de redes", 1, 190),
        new Modulo("CMO", "Fundamentos de computación en la nube", 1, 50),
        new Modulo("1709", "Itinerario personal para la empleabilidad I", 1, 100),
        new Modulo("0377", "Administración de sistemas gestores de bases de datos", 2, 110),
        new Modulo("0374", "Administración de sistemas operativos", 2, 150),
        new Modulo("0376", "Implantación de aplicaciones web", 2, 100),
        new Modulo("0378", "Seguridad y alta disponibilidad", 2, 160),
        new Modulo("0375", "Servicios de red e internet", 2, 160),
        new Modulo("0179", "Inglés profesional (GS)", 2, 50),
        new Modulo("1710", "Itinerario personal para la empleabilidad II", 2, 70),
        new Modulo("1665", "Digitalización aplicada a los sectores productivos (GS)", 2, 30),
        new Modulo("1708", "Sostenibilidad aplicada al sistema productivo", 2, 30),
        new Modulo("CMO", "Arquitectura en la nube", 2, 90),
        new Modulo("0379", "Proyecto intermodular de administración de sistemas informáticos en red", 2, 50)
    ]),
    new Ciclo("DAM", "Desarrollo de Aplicaciones Multiplataforma", "Superior", "Informática y Comunicaciones", 2000, 500, "ciclo-dam", [
        new Modulo("0484", "Bases de datos", 1, 205),
        new Modulo("0487", "Entornos de desarrollo", 1, 60),
        new Modulo("0373", "Lenguajes de marcas y sistemas de gestión de información", 1, 110),
        new Modulo("0485", "Programación", 1, 270),
        new Modulo("0483", "Sistemas informáticos", 1, 205),
        new Modulo("CMO", "Módulo profesional optativo", 1, 50),
        new Modulo("1709", "Itinerario personal para la empleabilidad I", 1, 100),
        new Modulo("0486", "Acceso a datos", 2, 165),
        new Modulo("0488", "Desarrollo de interfaces", 2, 150),
        new Modulo("0490", "Programación de servicios y procesos", 2, 135),
        new Modulo("0489", "Programación multimedia y dispositivos móviles", 2, 135),
        new Modulo("0491", "Sistemas de gestión empresarial", 2, 95),
        new Modulo("0179", "Inglés profesional (GS)", 2, 50),
        new Modulo("1710", "Itinerario personal para la empleabilidad II", 2, 70),
        new Modulo("1665", "Digitalización aplicada a los sectores productivos (GS)", 2, 30),
        new Modulo("1708", "Sostenibilidad aplicada al sistema productivo", 2, 30),
        new Modulo("CMO", "Módulo profesional optativo", 2, 90),
        new Modulo("0492", "Proyecto intermodular de desarrollo de aplicaciones multiplataforma", 2, 50)
    ]),
    new Ciclo("DAW", "Desarrollo de Aplicaciones Web", "Superior", "Informática y Comunicaciones", 2000, 500, "ciclo-daw", [
        new Modulo("0484", "Bases de datos", 1, 205),
        new Modulo("0487", "Entornos de desarrollo", 1, 60),
        new Modulo("0373", "Lenguajes de marcas y sistemas de gestión de información", 1, 110),
        new Modulo("0485", "Programación", 1, 270),
        new Modulo("0483", "Sistemas informáticos", 1, 205),
        new Modulo("CMO", "Fundamentos de la computación en la nube", 1, 50),
        new Modulo("1709", "Itinerario personal para la empleabilidad I", 1, 100),
        new Modulo("0612", "Desarrollo web en entorno cliente", 2, 205),
        new Modulo("0613", "Desarrollo web en entorno servidor", 2, 265),
        new Modulo("0614", "Despliegue de aplicaciones web", 2, 90),
        new Modulo("0615", "Diseño de interfaces web", 2, 120),
        new Modulo("0179", "Inglés profesional (GS)", 2, 50),
        new Modulo("1710", "Itinerario personal para la empleabilidad II", 2, 70),
        new Modulo("1665", "Digitalización aplicada a los sectores productivos (GS)", 2, 30),
        new Modulo("1708", "Sostenibilidad aplicada al sistema productivo", 2, 30),
        new Modulo("CMO", "Ampliación de programación en entorno cliente", 2, 90),
        new Modulo("0616", "Proyecto intermodular de desarrollo de aplicaciones web", 2, 50)
    ]),
    new Ciclo("SMR", "Sistemas Microinformáticos y Redes", "Medio", "Informática y Comunicaciones", 2000, 500, "ciclo-smr", []),
    new Ciclo("IO", "Informática de Oficina", "Básico", "Informática y Comunicaciones", 2000, 400, "ciclo-io", []),
    new Ciclo("AFES", "Administración y Finanzas, especialidad Seguros", "Superior", "Administración y Gestión", 2000, 1000, "ciclo-afes", []),
    new Ciclo("GA", "Gestión Administrativa", "Medio", "Administración y Gestión", 2000, 500, "ciclo-ga", []),
    new Ciclo("AVGE", "Agencias de Viajes y Gestión de Eventos", "Superior", "Hostelería y Turismo", 2000, 500, "ciclo-avge", []),
    new Ciclo("GIAT", "Guía, Información y Asistencias Turísticas", "Superior", "Hostelería y Turismo", 2000, 500, "ciclo-giat", [])
];
