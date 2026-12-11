package es.iestetuan.gestor.util;

import es.iestetuan.gestor.modelo.Ciclo;
import es.iestetuan.gestor.modelo.Grado;
import es.iestetuan.gestor.modelo.Modulo;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

/**
 * @author Wenzel Addug
 */
class ExportadorXMLTest {

    @Test
    void escapaLosCaracteresEspeciales() {
        assertEquals("B&amp;B &lt;Hotels&gt;", ExportadorXML.escapar("B&B <Hotels>"));
    }

    @Test
    void generaElCicloConSusModulos() {
        Ciclo c = new Ciclo("IFCS03", "DAW", "Desarrollo de Aplicaciones Web", Grado.SUPERIOR,
                "Informática y Comunicaciones", 2000, 500);
        c.anadirModulo(new Modulo("0485", "Programación", 270, 1, 8));
        String xml = ExportadorXML.aXML(List.of(c));

        assertTrue(xml.startsWith("<?xml version=\"1.0\" encoding=\"UTF-8\"?>"));
        assertTrue(xml.contains("<ciclo codigo=\"IFCS03\" grado=\"Superior\">"));
        assertTrue(xml.contains("<modulo codigo=\"0485\" curso=\"1\" horas=\"270\">Programación</modulo>"));
        assertTrue(xml.trim().endsWith("</ciclos>"));
    }
}
