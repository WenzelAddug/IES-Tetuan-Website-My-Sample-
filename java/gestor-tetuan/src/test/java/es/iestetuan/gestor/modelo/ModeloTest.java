package es.iestetuan.gestor.modelo;

import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Pruebas de las clases del modelo.
 *
 * @author Wenzel Addug
 */
class ModeloTest {

    @Test
    void moduloConHorasNegativasDaError() {
        assertThrows(IllegalArgumentException.class, () -> new Modulo("0001", "Malo", -5, 1, 2));
    }

    @Test
    void moduloConCursoTresDaError() {
        assertThrows(IllegalArgumentException.class, () -> new Modulo("0001", "Malo", 100, 3, 2));
    }

    @Test
    void optativo() {
        assertTrue(new Modulo("CMO", "Optativo", 50, 1, 2).esOptativo());
        assertFalse(new Modulo("0485", "Programación", 270, 1, 8).esOptativo());
    }

    @Test
    void gradoDesdeTexto() {
        assertEquals(Grado.BASICO, Grado.desdeTexto("Básico"));
        assertEquals(Grado.SUPERIOR, Grado.desdeTexto("superior"));
        assertThrows(IllegalArgumentException.class, () -> Grado.desdeTexto("Máster"));
    }

    @Test
    void empresasIgualesSinMirarMayusculas() {
        HashSet<Empresa> conjunto = new HashSet<>();
        conjunto.add(new Empresa("Accenture", "Tecnología"));
        conjunto.add(new Empresa("ACCENTURE", "Tecnología"));
        assertEquals(1, conjunto.size());
    }

    @Test
    void ordenarEmpresas() {
        ArrayList<Empresa> lista = new ArrayList<>();
        lista.add(new Empresa("Pelayo", "Seguros"));
        lista.add(new Empresa("allianz", "Seguros"));
        lista.add(new Empresa("Mapfre", "Seguros"));
        Collections.sort(lista);
        assertEquals("allianz", lista.get(0).getNombre());
        assertEquals("Pelayo", lista.get(2).getNombre());
    }

    @Test
    void empresaExtranjera() {
        assertTrue(new Empresa(1, "Travelmania GmbH", "Turismo", "Alemania").esExtranjera());
        assertFalse(new Empresa("Paradores", "Alojamiento").esExtranjera());
    }
}
