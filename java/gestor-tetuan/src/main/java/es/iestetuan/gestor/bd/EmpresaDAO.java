package es.iestetuan.gestor.bd;

import es.iestetuan.gestor.modelo.Empresa;

import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Types;
import java.util.ArrayList;

/**
 * Consultas y altas de empresas colaboradoras.
 *
 * @author Wenzel Addug
 */
public class EmpresaDAO {

    private final Connection con;

    public EmpresaDAO(Connection con) {
        this.con = con;
    }

    public ArrayList<Empresa> porFamilia(String familia) throws SQLException {
        String sql = "SELECT id, nombre, sector, pais FROM v_empresas_familia "
                + "WHERE familia = ? ORDER BY nombre";
        ArrayList<Empresa> lista = new ArrayList<>();
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setString(1, familia);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    lista.add(new Empresa(rs.getInt("id"), rs.getString("nombre"),
                            rs.getString("sector"), rs.getString("pais")));
                }
            }
        }
        return lista;
    }

    public ArrayList<Empresa> buscar(String texto) throws SQLException {
        String sql = "SELECT id, nombre, sector, pais FROM empresas WHERE nombre LIKE ? ORDER BY nombre";
        ArrayList<Empresa> lista = new ArrayList<>();
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setString(1, "%" + texto + "%");
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    lista.add(new Empresa(rs.getInt("id"), rs.getString("nombre"),
                            rs.getString("sector"), rs.getString("pais")));
                }
            }
        }
        return lista;
    }

    /** Llama al procedimiento alta_empresa y devuelve el id de la empresa. */
    public int alta(Empresa e, String familia) throws SQLException {
        try (CallableStatement cs = con.prepareCall("{CALL alta_empresa(?, ?, ?, ?)}")) {
            cs.setString(1, e.getNombre());
            cs.setString(2, e.getSector());
            cs.setString(3, familia);
            cs.registerOutParameter(4, Types.SMALLINT);
            cs.execute();
            return cs.getInt(4);
        }
    }
}
