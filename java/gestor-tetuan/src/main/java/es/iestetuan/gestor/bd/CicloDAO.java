package es.iestetuan.gestor.bd;

import es.iestetuan.gestor.modelo.Ciclo;
import es.iestetuan.gestor.modelo.Grado;
import es.iestetuan.gestor.modelo.Modulo;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;

/**
 * Consultas de ciclos y módulos (patrón DAO).
 *
 * @author Wenzel Addug
 */
public class CicloDAO {

    private final Connection con;

    public CicloDAO(Connection con) {
        this.con = con;
    }

    public ArrayList<Ciclo> listar() throws SQLException {
        String sql = "SELECT c.codigo, c.siglas, c.nombre, c.grado, f.nombre AS familia, "
                + "c.horas, c.horas_empresa "
                + "FROM ciclos c INNER JOIN familias f ON f.id = c.familia_id "
                + "ORDER BY f.nombre, c.nombre";
        ArrayList<Ciclo> lista = new ArrayList<>();
        try (PreparedStatement ps = con.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                lista.add(new Ciclo(rs.getString("codigo"), rs.getString("siglas"),
                        rs.getString("nombre"), Grado.desdeTexto(rs.getString("grado")),
                        rs.getString("familia"), rs.getInt("horas"), rs.getInt("horas_empresa")));
            }
        }
        for (Ciclo c : lista) {
            cargarModulos(c);
        }
        return lista;
    }

    public Ciclo buscarPorSiglas(String siglas) throws SQLException {
        for (Ciclo c : listar()) {
            if (c.getSiglas().equalsIgnoreCase(siglas)) {
                return c;
            }
        }
        return null;
    }

    private void cargarModulos(Ciclo ciclo) throws SQLException {
        String sql = "SELECT codigo, nombre, horas, curso, horas_semana FROM modulos "
                + "WHERE ciclo_codigo = ? ORDER BY curso, id";
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setString(1, ciclo.getCodigo());
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    ciclo.anadirModulo(new Modulo(rs.getString("codigo"), rs.getString("nombre"),
                            rs.getInt("horas"), rs.getInt("curso"), rs.getInt("horas_semana")));
                }
            }
        }
    }
}
