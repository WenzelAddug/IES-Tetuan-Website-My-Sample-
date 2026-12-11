package es.iestetuan.gestor.util;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import static org.junit.jupiter.api.Assertions.*;

/**
 * @author Wenzel Addug
 */
class ValidadorTest {

    @ParameterizedTest
    @ValueSource(strings = {"Mapfre S.A", "Línea Directa Aseguradora", "HOTELES B&B",
        "Grupo PSN (Previsión Sanitaria Nacional)", "Viajes El Corte Inglés"})
    void nombresValidos(String nombre) {
        assertTrue(Validador.nombreEmpresaValido(nombre));
    }

    @ParameterizedTest
    @ValueSource(strings = {"", " ", "A", "12345", "<script>", "Empresa;DROP TABLE"})
    void nombresNoValidos(String nombre) {
        assertFalse(Validador.nombreEmpresaValido(nombre));
    }

    @Test
    void nombreNulo() {
        assertFalse(Validador.nombreEmpresaValido(null));
    }

    @Test
    void siglas() {
        assertTrue(Validador.siglasValidas("DAW"));
        assertTrue(Validador.siglasValidas("ASIR"));
        assertFalse(Validador.siglasValidas("daw"));
        assertFalse(Validador.siglasValidas("D"));
        assertFalse(Validador.siglasValidas("DAW1"));
    }

    @Test
    void opcionesDelMenu() {
        assertEquals(3, Validador.leerOpcion("3", 0, 5));
        assertEquals(0, Validador.leerOpcion(" 0 ", 0, 5));
        assertEquals(-1, Validador.leerOpcion("6", 0, 5));
        assertEquals(-1, Validador.leerOpcion("hola", 0, 5));
        assertEquals(-1, Validador.leerOpcion("", 0, 5));
    }
}
