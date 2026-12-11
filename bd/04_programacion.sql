-- =====================================================================
-- Programación en la base de datos: función, procedimientos y triggers
-- Autor: Wenzel Addug
-- =====================================================================

USE tetuan_centro;

DELIMITER //

-- Función: horas totales de un curso de un ciclo
DROP FUNCTION IF EXISTS horas_curso //
CREATE FUNCTION horas_curso(p_ciclo VARCHAR(10), p_curso TINYINT)
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE v_total INT DEFAULT 0;

    SELECT IFNULL(SUM(horas), 0) INTO v_total
    FROM modulos
    WHERE ciclo_codigo = p_ciclo AND curso = p_curso;

    RETURN v_total;
END //

-- Procedimiento: da de alta una empresa y la asocia a una familia.
-- Si la empresa ya existe solo añade la familia.
DROP PROCEDURE IF EXISTS alta_empresa //
CREATE PROCEDURE alta_empresa(
    IN p_nombre VARCHAR(120),
    IN p_sector VARCHAR(40),
    IN p_familia VARCHAR(60),
    OUT p_id SMALLINT UNSIGNED
)
BEGIN
    DECLARE v_familia TINYINT UNSIGNED;

    SELECT id INTO v_familia FROM familias WHERE nombre = p_familia;

    IF v_familia IS NULL THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Esa familia profesional no existe';
    END IF;

    SELECT id INTO p_id FROM empresas WHERE nombre = p_nombre;

    IF p_id IS NULL THEN
        INSERT INTO empresas (nombre, sector) VALUES (p_nombre, p_sector);
        SET p_id = LAST_INSERT_ID();
    END IF;

    INSERT IGNORE INTO empresa_familia (empresa_id, familia_id) VALUES (p_id, v_familia);
END //

-- Procedimiento con cursor: muestra un resumen de horas de todos los ciclos
DROP PROCEDURE IF EXISTS resumen_ciclos //
CREATE PROCEDURE resumen_ciclos()
BEGIN
    DECLARE v_fin BOOLEAN DEFAULT FALSE;
    DECLARE v_codigo VARCHAR(10);
    DECLARE c_ciclos CURSOR FOR SELECT codigo FROM ciclos ORDER BY codigo;
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_fin = TRUE;

    DROP TEMPORARY TABLE IF EXISTS tmp_resumen;
    CREATE TEMPORARY TABLE tmp_resumen (
        ciclo VARCHAR(10), primero INT, segundo INT, total INT
    );

    OPEN c_ciclos;
    bucle: LOOP
        FETCH c_ciclos INTO v_codigo;
        IF v_fin THEN
            LEAVE bucle;
        END IF;
        INSERT INTO tmp_resumen
        VALUES (v_codigo, horas_curso(v_codigo, 1), horas_curso(v_codigo, 2),
                horas_curso(v_codigo, 1) + horas_curso(v_codigo, 2));
    END LOOP;
    CLOSE c_ciclos;

    SELECT * FROM tmp_resumen;
END //

-- Trigger: no deja meter un módulo con 0 horas ni con más horas que el ciclo
DROP TRIGGER IF EXISTS tr_modulos_horas //
CREATE TRIGGER tr_modulos_horas
BEFORE INSERT ON modulos
FOR EACH ROW
BEGIN
    IF NEW.horas = 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Un módulo no puede tener 0 horas';
    END IF;

    IF horas_curso(NEW.ciclo_codigo, 1) + horas_curso(NEW.ciclo_codigo, 2) + NEW.horas
       > (SELECT horas FROM ciclos WHERE codigo = NEW.ciclo_codigo) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El ciclo se pasaría de sus horas totales';
    END IF;
END //

-- Triggers de auditoría: guardan quién da de alta o de baja una empresa
-- (USER() es el usuario conectado; CURRENT_USER() daría el creador del trigger)
DROP TRIGGER IF EXISTS tr_empresas_alta //
CREATE TRIGGER tr_empresas_alta
AFTER INSERT ON empresas
FOR EACH ROW
BEGIN
    INSERT INTO auditoria_empresas (accion, empresa, usuario)
    VALUES ('ALTA', NEW.nombre, USER());
END //

DROP TRIGGER IF EXISTS tr_empresas_baja //
CREATE TRIGGER tr_empresas_baja
AFTER DELETE ON empresas
FOR EACH ROW
BEGIN
    INSERT INTO auditoria_empresas (accion, empresa, usuario)
    VALUES ('BAJA', OLD.nombre, USER());
END //

DELIMITER ;

-- Pruebas
SELECT horas_curso('IFCS03', 1) AS daw_primero, horas_curso('IFCS03', 2) AS daw_segundo;
CALL resumen_ciclos();
CALL alta_empresa('Empresa de prueba SL', 'Tecnología', 'Informática y Comunicaciones', @id);
SELECT @id AS id_nueva, (SELECT COUNT(*) FROM auditoria_empresas) AS registros_auditoria;
DELETE FROM empresas WHERE id = @id;
