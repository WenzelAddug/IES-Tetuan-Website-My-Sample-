package es.iestetuan.gestor.util;

/**
 * Comprobaciones de los datos que escribe el usuario en el menú.
 *
 * @author Wenzel Addug
 */
public class Validador {

    // Letras (con tildes y ñ), números, espacios y algunos signos de nombres de empresa
    private static final String PATRON_NOMBRE = "[\\p{L}0-9 .,&()'/-]{2,120}";
    private static final String PATRON_SIGLAS = "[A-Z]{2,6}";

    private Validador() {
    }

    public static boolean nombreEmpresaValido(String nombre) {
        if (nombre == null) {
            return false;
        }
        String limpio = nombre.trim();
        return limpio.matches(PATRON_NOMBRE) && !limpio.matches("[0-9 ]+");
    }

    public static boolean siglasValidas(String siglas) {
        return siglas != null && siglas.matches(PATRON_SIGLAS);
    }

    /** Opción del menú entre min y max. Devuelve -1 si no es un número válido. */
    public static int leerOpcion(String texto, int min, int max) {
        try {
            int n = Integer.parseInt(texto.trim());
            if (n >= min && n <= max) {
                return n;
            }
        } catch (NumberFormatException e) {
            // no es un número
        }
        return -1;
    }
}
