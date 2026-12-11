package es.iestetuan.gestor.util;

import es.iestetuan.gestor.modelo.Ciclo;
import es.iestetuan.gestor.modelo.Grado;
import es.iestetuan.gestor.modelo.Modulo;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Pruebas del plan de estudios con los módulos reales de DAW.
 *
 * @author Wenzel Addug
 */
class PlanEstudiosTest {

    private Ciclo daw;

    @BeforeEach
    void crearDAW() {
        daw = new Ciclo("IFCS03", "DAW", "Desarrollo de Aplicaciones Web", Grado.SUPERIOR,
                "Informática y Comunicaciones", 2000, 500);
        // 1º curso
        daw.anadirModulo(new Modulo("0484", "Bases de datos", 205, 1, 6));
        daw.anadirModulo(new Modulo("0487", "Entornos de desarrollo", 60, 1, 2));
        daw.anadirModulo(new Modulo("0373", "Lenguajes de marcas", 110, 1, 3));
        daw.anadirModulo(new Modulo("0485", "Programación", 270, 1, 8));
        daw.anadirModulo(new Modulo("0483", "Sistemas informáticos", 205, 1, 6));
        daw.anadirModulo(new Modulo("CMO", "Fundamentos de la computación en la nube", 50, 1, 2));
        daw.anadirModulo(new Modulo("1709", "Itinerario personal para la empleabilidad I", 100, 1, 3));
        // 2º curso
        daw.anadirModulo(new Modulo("0612", "Desarrollo web en entorno cliente", 205, 2, 6));
        daw.anadirModulo(new Modulo("0613", "Desarrollo web en entorno servidor", 265, 2, 8));
        daw.anadirModulo(new Modulo("0614", "Despliegue de aplicaciones web", 90, 2, 3));
        daw.anadirModulo(new Modulo("0615", "Diseño de interfaces web", 120, 2, 4));
        daw.anadirModulo(new Modulo("0179", "Inglés profesional (GS)", 50, 2, 2));
        daw.anadirModulo(new Modulo("1710", "Itinerario personal para la empleabilidad II", 70, 2, 2));
        daw.anadirModulo(new Modulo("1665", "Digitalización aplicada", 30, 2, 1));
        daw.anadirModulo(new Modulo("1708", "Sostenibilidad aplicada", 30, 2, 1));
        daw.anadirModulo(new Modulo("CMO", "Ampliación de programación en entorno cliente", 90, 2, 3));
        daw.anadirModulo(new Modulo("0616", "Proyecto intermodular", 50, 2, 0));
    }

    @Test
    @DisplayName("Cada curso de DAW tiene 1000 horas")
    void horasPorCurso() {
        assertEquals(1000, PlanEstudios.horasCurso(daw, 1));
        assertEquals(1000, PlanEstudios.horasCurso(daw, 2));
    }

    @Test
    @DisplayName("Cada curso suma 30 horas a la semana")
    void horasSemana() {
        assertEquals(30, PlanEstudios.horasSemanaCurso(daw, 1));
        assertEquals(30, PlanEstudios.horasSemanaCurso(daw, 2));
    }

    @Test
    void planCorrecto() {
        assertTrue(PlanEstudios.esCorrecto(daw));
    }

    @Test
    void planIncorrectoSiFaltaUnModulo() {
        Ciclo incompleto = new Ciclo("X", "X", "Ciclo incompleto", Grado.MEDIO, "Prueba", 2000, 400);
        incompleto.anadirModulo(new Modulo("0001", "Único módulo", 100, 1, 3));
        assertFalse(PlanEstudios.esCorrecto(incompleto));
    }

    @Test
    void elModuloMasLargoEsProgramacion() {
        assertEquals("Programación", PlanEstudios.moduloMasLargo(daw).getNombre());
    }

    @Test
    void cicloSinModulos() {
        Ciclo vacio = new Ciclo("X", "X", "Vacío", Grado.BASICO, "Prueba", 2000, 400);
        assertNull(PlanEstudios.moduloMasLargo(vacio));
        assertEquals(0, PlanEstudios.horasCurso(vacio, 1));
    }

    @Test
    void dosOptativos() {
        assertEquals(2, PlanEstudios.contarOptativos(daw));
    }

    @Test
    void porcentajeEnLaEmpresa() {
        assertEquals(25.0, daw.porcentajeEmpresa(), 0.001);
    }
}
