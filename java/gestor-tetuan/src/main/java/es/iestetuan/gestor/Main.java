package es.iestetuan.gestor;

import es.iestetuan.gestor.bd.CicloDAO;
import es.iestetuan.gestor.bd.ConexionBD;
import es.iestetuan.gestor.bd.EmpresaDAO;
import es.iestetuan.gestor.modelo.Ciclo;
import es.iestetuan.gestor.modelo.Empresa;
import es.iestetuan.gestor.modelo.Modulo;
import es.iestetuan.gestor.util.ExportadorXML;
import es.iestetuan.gestor.util.PlanEstudios;
import es.iestetuan.gestor.util.Validador;

import java.io.IOException;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Scanner;

/**
 * Menú de consola del gestor del IES Tetuán (1º DAW · Programación).
 *
 * @author Wenzel Addug
 */
public class Main {

    private static final String[] FAMILIAS = {
        "Administración y Gestión", "Informática y Comunicaciones", "Hostelería y Turismo"
    };

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        try (Connection con = ConexionBD.abrir()) {
            CicloDAO ciclos = new CicloDAO(con);
            EmpresaDAO empresas = new EmpresaDAO(con);
            int opcion;

            do {
                mostrarMenu();
                opcion = Validador.leerOpcion(sc.nextLine(), 0, 5);

                switch (opcion) {
                    case 1 -> listarCiclos(ciclos);
                    case 2 -> verPlan(ciclos, sc);
                    case 3 -> listarEmpresas(empresas, sc);
                    case 4 -> altaEmpresa(empresas, sc);
                    case 5 -> exportarXML(ciclos);
                    case 0 -> System.out.println("¡Hasta luego!");
                    default -> System.out.println("Opción no válida.");
                }
            } while (opcion != 0);

        } catch (SQLException e) {
            System.out.println("Error con la base de datos: " + e.getMessage());
        }
    }

    private static void mostrarMenu() {
        System.out.println();
        System.out.println("=== IES Tetuán de las Victorias ===");
        System.out.println("1. Ver los ciclos");
        System.out.println("2. Ver el plan de estudios de un ciclo");
        System.out.println("3. Ver las empresas de una familia");
        System.out.println("4. Dar de alta una empresa");
        System.out.println("5. Exportar los ciclos a XML");
        System.out.println("0. Salir");
        System.out.print("Opción: ");
    }

    private static void listarCiclos(CicloDAO dao) throws SQLException {
        for (Ciclo c : dao.listar()) {
            System.out.printf("%s  (%.0f %% en la empresa)%n", c, c.porcentajeEmpresa());
        }
    }

    private static void verPlan(CicloDAO dao, Scanner sc) throws SQLException {
        System.out.print("Siglas del ciclo (DAW, DAM, ASIR): ");
        String siglas = sc.nextLine().trim().toUpperCase();
        if (!Validador.siglasValidas(siglas)) {
            System.out.println("Siglas no válidas.");
            return;
        }
        Ciclo c = dao.buscarPorSiglas(siglas);
        if (c == null) {
            System.out.println("No existe ese ciclo.");
        } else if (c.getModulos().isEmpty()) {
            System.out.println("Todavía no hay módulos guardados para " + siglas + ".");
        } else {
            for (int curso = 1; curso <= 2; curso++) {
                System.out.println("--- " + curso + "º curso: " + PlanEstudios.horasCurso(c, curso) + " horas");
                for (Modulo m : c.getModulos()) {
                    if (m.getCurso() == curso) {
                        System.out.println(m);
                    }
                }
            }
            System.out.println("Módulo más largo: " + PlanEstudios.moduloMasLargo(c).getNombre());
            System.out.println("Plan correcto: " + (PlanEstudios.esCorrecto(c) ? "sí" : "no"));
        }
    }

    private static int elegirFamilia(Scanner sc) {
        for (int i = 0; i < FAMILIAS.length; i++) {
            System.out.println((i + 1) + ". " + FAMILIAS[i]);
        }
        System.out.print("Familia: ");
        return Validador.leerOpcion(sc.nextLine(), 1, FAMILIAS.length);
    }

    private static void listarEmpresas(EmpresaDAO dao, Scanner sc) throws SQLException {
        int f = elegirFamilia(sc);
        if (f == -1) {
            System.out.println("Familia no válida.");
            return;
        }
        ArrayList<Empresa> lista = dao.porFamilia(FAMILIAS[f - 1]);
        for (Empresa e : lista) {
            System.out.println(" - " + e);
        }
        System.out.println(lista.size() + " empresas.");
    }

    private static void altaEmpresa(EmpresaDAO dao, Scanner sc) throws SQLException {
        System.out.print("Nombre de la empresa: ");
        String nombre = sc.nextLine().trim();
        if (!Validador.nombreEmpresaValido(nombre)) {
            System.out.println("Nombre no válido.");
            return;
        }
        System.out.print("Sector: ");
        String sector = sc.nextLine().trim();
        int f = elegirFamilia(sc);
        if (f == -1 || sector.isEmpty()) {
            System.out.println("Datos no válidos.");
            return;
        }
        int id = dao.alta(new Empresa(nombre, sector), FAMILIAS[f - 1]);
        System.out.println("Empresa guardada con el id " + id + ".");
    }

    private static void exportarXML(CicloDAO dao) throws SQLException {
        try {
            ExportadorXML.guardar(dao.listar(), "ciclos.xml");
            System.out.println("Guardado en ciclos.xml");
        } catch (IOException e) {
            System.out.println("No se pudo guardar: " + e.getMessage());
        }
    }
}
