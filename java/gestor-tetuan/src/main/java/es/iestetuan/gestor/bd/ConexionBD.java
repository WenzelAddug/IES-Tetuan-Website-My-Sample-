package es.iestetuan.gestor.bd;

import java.io.IOException;
import java.io.InputStream;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

/**
 * Abre la conexión JDBC con los datos de bd.properties.
 *
 * @author Wenzel Addug
 */
public class ConexionBD {

    private ConexionBD() {
    }

    public static Connection abrir() throws SQLException {
        Properties p = new Properties();
        try (InputStream in = ConexionBD.class.getResourceAsStream("/bd.properties")) {
            if (in == null) {
                throw new SQLException("No encuentro bd.properties");
            }
            p.load(in);
        } catch (IOException e) {
            throw new SQLException("No puedo leer bd.properties", e);
        }
        return DriverManager.getConnection(p.getProperty("url"),
                p.getProperty("usuario"), p.getProperty("clave"));
    }
}
