-- =====================================================================
-- Usuarios y permisos (DCL)
-- Autor: Wenzel Addug
-- Cambia las contraseñas antes de usarlo fuera de clase.
-- =====================================================================

-- Usuario del programa en Java: solo lee y da de alta empresas
DROP USER IF EXISTS 'tetuan_app'@'localhost';
CREATE USER 'tetuan_app'@'localhost' IDENTIFIED BY 'CambiaEsta_2026';
GRANT SELECT ON tetuan_centro.* TO 'tetuan_app'@'localhost';
GRANT INSERT ON tetuan_centro.empresas TO 'tetuan_app'@'localhost';
GRANT INSERT ON tetuan_centro.empresa_familia TO 'tetuan_app'@'localhost';
GRANT EXECUTE ON PROCEDURE tetuan_centro.alta_empresa TO 'tetuan_app'@'localhost';

-- Usuario para las copias de seguridad (scripts/copia-seguridad.sh)
DROP USER IF EXISTS 'tetuan_copias'@'localhost';
CREATE USER 'tetuan_copias'@'localhost' IDENTIFIED BY 'CambiaEsta_Copias_2026';
GRANT SELECT, SHOW VIEW, TRIGGER, LOCK TABLES, EVENT ON tetuan_centro.* TO 'tetuan_copias'@'localhost';

FLUSH PRIVILEGES;
