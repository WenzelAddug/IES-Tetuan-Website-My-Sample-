package es.iestetuan.gestor.modelo;

import java.util.Objects;

/**
 * Empresa colaboradora del centro.
 *
 * @author Wenzel Addug
 */
public class Empresa implements Comparable<Empresa> {

    private int id;
    private String nombre;
    private String sector;
    private String pais;

    public Empresa(int id, String nombre, String sector, String pais) {
        this.id = id;
        this.nombre = nombre;
        this.sector = sector;
        this.pais = pais;
    }

    /** Empresa nueva, todavía sin id (lo pone la base de datos). */
    public Empresa(String nombre, String sector) {
        this(0, nombre, sector, "España");
    }

    public int getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public String getSector() {
        return sector;
    }

    public String getPais() {
        return pais;
    }

    public boolean esExtranjera() {
        return !pais.equals("España") && !pais.equals("Sin indicar");
    }

    /** Dos empresas son la misma si se llaman igual (sin mirar mayúsculas). */
    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Empresa)) {
            return false;
        }
        Empresa otra = (Empresa) o;
        return nombre.equalsIgnoreCase(otra.nombre);
    }

    @Override
    public int hashCode() {
        return Objects.hash(nombre.toLowerCase());
    }

    /** Ordena por nombre, sin mirar mayúsculas. */
    @Override
    public int compareTo(Empresa otra) {
        return nombre.compareToIgnoreCase(otra.nombre);
    }

    @Override
    public String toString() {
        return nombre + " [" + sector + ", " + pais + "]";
    }
}
