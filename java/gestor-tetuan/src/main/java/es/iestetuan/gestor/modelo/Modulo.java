package es.iestetuan.gestor.modelo;

/**
 * Módulo profesional de un ciclo (una fila de la tabla modulos).
 *
 * @author Wenzel Addug
 */
public class Modulo {

    private String codigo;
    private String nombre;
    private int horas;
    private int curso;
    private int horasSemana;   // 0 si no tiene (proyecto intermodular)

    public Modulo(String codigo, String nombre, int horas, int curso, int horasSemana) {
        if (horas <= 0) {
            throw new IllegalArgumentException("Las horas tienen que ser positivas");
        }
        if (curso != 1 && curso != 2) {
            throw new IllegalArgumentException("El curso solo puede ser 1 o 2");
        }
        this.codigo = codigo;
        this.nombre = nombre;
        this.horas = horas;
        this.curso = curso;
        this.horasSemana = horasSemana;
    }

    public String getCodigo() {
        return codigo;
    }

    public String getNombre() {
        return nombre;
    }

    public int getHoras() {
        return horas;
    }

    public int getCurso() {
        return curso;
    }

    public int getHorasSemana() {
        return horasSemana;
    }

    /** Los módulos con código CMO son los optativos que elige el centro. */
    public boolean esOptativo() {
        return codigo.equals("CMO");
    }

    @Override
    public String toString() {
        return String.format("%-5s %-60s %4d h  %dº", codigo, nombre, horas, curso);
    }
}
