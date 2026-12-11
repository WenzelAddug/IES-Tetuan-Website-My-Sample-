package es.iestetuan.gestor.util;

import es.iestetuan.gestor.modelo.Ciclo;
import es.iestetuan.gestor.modelo.Modulo;

/**
 * Cálculos sobre el plan de estudios de un ciclo.
 * No usa la base de datos, así se puede probar con JUnit.
 *
 * @author Wenzel Addug
 */
public class PlanEstudios {

    /** Horas semanales que tiene que sumar cada curso. */
    public static final int HORAS_SEMANA = 30;

    private PlanEstudios() {
        // solo métodos estáticos
    }

    public static int horasCurso(Ciclo ciclo, int curso) {
        int total = 0;
        for (Modulo m : ciclo.getModulos()) {
            if (m.getCurso() == curso) {
                total += m.getHoras();
            }
        }
        return total;
    }

    public static int horasSemanaCurso(Ciclo ciclo, int curso) {
        int total = 0;
        for (Modulo m : ciclo.getModulos()) {
            if (m.getCurso() == curso) {
                total += m.getHorasSemana();
            }
        }
        return total;
    }

    /** El plan está bien si suma las horas del ciclo y 30 horas a la semana por curso. */
    public static boolean esCorrecto(Ciclo ciclo) {
        int total = horasCurso(ciclo, 1) + horasCurso(ciclo, 2);
        return total == ciclo.getHoras()
                && horasSemanaCurso(ciclo, 1) == HORAS_SEMANA
                && horasSemanaCurso(ciclo, 2) == HORAS_SEMANA;
    }

    /** El módulo con más horas del ciclo (o null si no tiene módulos). */
    public static Modulo moduloMasLargo(Ciclo ciclo) {
        Modulo mayor = null;
        for (Modulo m : ciclo.getModulos()) {
            if (mayor == null || m.getHoras() > mayor.getHoras()) {
                mayor = m;
            }
        }
        return mayor;
    }

    public static int contarOptativos(Ciclo ciclo) {
        int n = 0;
        for (Modulo m : ciclo.getModulos()) {
            if (m.esOptativo()) {
                n++;
            }
        }
        return n;
    }
}
