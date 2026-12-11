package es.iestetuan.gestor.util;

import es.iestetuan.gestor.modelo.Ciclo;
import es.iestetuan.gestor.modelo.Modulo;

import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

/**
 * Genera el fichero ciclos.xml (Lenguajes de Marcas) a partir de los ciclos.
 * El XML cumple el esquema xml/ciclos.xsd y se ve con xml/ciclos.xsl.
 *
 * @author Wenzel Addug
 */
public class ExportadorXML {

    private ExportadorXML() {
    }

    public static String aXML(List<Ciclo> ciclos) {
        StringBuilder sb = new StringBuilder();
        sb.append("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n");
        sb.append("<?xml-stylesheet type=\"text/xsl\" href=\"ciclos.xsl\"?>\n");
        sb.append("<ciclos xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" ")
          .append("xsi:noNamespaceSchemaLocation=\"ciclos.xsd\" centro=\"IES Tetuán de las Victorias\">\n");
        for (Ciclo c : ciclos) {
            sb.append("    <ciclo codigo=\"").append(c.getCodigo())
              .append("\" grado=\"").append(c.getGrado().getTexto()).append("\">\n");
            sb.append("        <siglas>").append(escapar(c.getSiglas())).append("</siglas>\n");
            sb.append("        <nombre>").append(escapar(c.getNombre())).append("</nombre>\n");
            sb.append("        <familia>").append(escapar(c.getFamilia())).append("</familia>\n");
            sb.append("        <horas total=\"").append(c.getHoras())
              .append("\" empresa=\"").append(c.getHorasEmpresa()).append("\"/>\n");
            if (!c.getModulos().isEmpty()) {
                sb.append("        <modulos>\n");
                for (Modulo m : c.getModulos()) {
                    sb.append("            <modulo codigo=\"").append(m.getCodigo())
                      .append("\" curso=\"").append(m.getCurso())
                      .append("\" horas=\"").append(m.getHoras()).append("\">")
                      .append(escapar(m.getNombre())).append("</modulo>\n");
                }
                sb.append("        </modulos>\n");
            }
            sb.append("    </ciclo>\n");
        }
        sb.append("</ciclos>\n");
        return sb.toString();
    }

    public static void guardar(List<Ciclo> ciclos, String ruta) throws IOException {
        try (PrintWriter pw = new PrintWriter(new FileWriter(ruta, java.nio.charset.StandardCharsets.UTF_8))) {
            pw.print(aXML(ciclos));
        }
    }

    /** Cambia los caracteres especiales de XML por sus entidades. */
    public static String escapar(String texto) {
        return texto.replace("&", "&amp;")
                    .replace("<", "&lt;")
                    .replace(">", "&gt;")
                    .replace("\"", "&quot;");
    }
}
