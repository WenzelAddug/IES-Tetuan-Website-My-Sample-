package es.iestetuan.gestor.modelo;

/**
 * Grado de un ciclo formativo. Los nombres coinciden con el ENUM de la tabla ciclos.
 *
 * @author Wenzel Addug
 */
public enum Grado {
    BASICO("Básico"),
    MEDIO("Medio"),
    SUPERIOR("Superior");

    private final String texto;

    Grado(String texto) {
        this.texto = texto;
    }

    public String getTexto() {
        return texto;
    }

    /** Pasa el texto de la base de datos ("Básico", "Medio"...) al enum. */
    public static Grado desdeTexto(String texto) {
        for (Grado g : values()) {
            if (g.texto.equalsIgnoreCase(texto)) {
                return g;
            }
        }
        throw new IllegalArgumentException("Grado desconocido: " + texto);
    }
}
