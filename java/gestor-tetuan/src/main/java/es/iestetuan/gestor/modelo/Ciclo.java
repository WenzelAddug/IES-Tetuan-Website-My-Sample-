package es.iestetuan.gestor.modelo;

import java.util.ArrayList;

/**
 * Ciclo formativo con sus módulos.
 *
 * @author Wenzel Addug
 */
public class Ciclo {

    private String codigo;
    private String siglas;
    private String nombre;
    private Grado grado;
    private String familia;
    private int horas;
    private int horasEmpresa;
    private ArrayList<Modulo> modulos;

    public Ciclo(String codigo, String siglas, String nombre, Grado grado, String familia,
                 int horas, int horasEmpresa) {
        this.codigo = codigo;
        this.siglas = siglas;
        this.nombre = nombre;
        this.grado = grado;
        this.familia = familia;
        this.horas = horas;
        this.horasEmpresa = horasEmpresa;
        this.modulos = new ArrayList<>();
    }

    public void anadirModulo(Modulo m) {
        modulos.add(m);
    }

    public String getCodigo() {
        return codigo;
    }

    public String getSiglas() {
        return siglas;
    }

    public String getNombre() {
        return nombre;
    }

    public Grado getGrado() {
        return grado;
    }

    public String getFamilia() {
        return familia;
    }

    public int getHoras() {
        return horas;
    }

    public int getHorasEmpresa() {
        return horasEmpresa;
    }

    public ArrayList<Modulo> getModulos() {
        return modulos;
    }

    /** Porcentaje de horas que se pasan en la empresa (formación dual). */
    public double porcentajeEmpresa() {
        return horasEmpresa * 100.0 / horas;
    }

    @Override
    public String toString() {
        return siglas + " - " + nombre + " (Grado " + grado.getTexto() + ", " + familia + ")";
    }
}
