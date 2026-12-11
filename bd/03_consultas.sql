-- =====================================================================
-- Consultas (DQL) y vistas
-- Autor: Wenzel Addug
-- =====================================================================

USE tetuan_centro;

-- 1. Ciclos con su familia, ordenados por grado y nombre (JOIN)
SELECT c.siglas, c.nombre, c.grado, f.nombre AS familia
FROM ciclos c
    INNER JOIN familias f ON f.id = c.familia_id
ORDER BY FIELD(c.grado, 'Superior', 'Medio', 'Básico'), c.nombre;

-- 2. Cuántos ciclos tiene cada familia (GROUP BY)
SELECT f.nombre AS familia, COUNT(c.codigo) AS num_ciclos
FROM familias f
    LEFT JOIN ciclos c ON c.familia_id = f.id
GROUP BY f.id, f.nombre
ORDER BY num_ciclos DESC;

-- 3. Módulos de 2º de DAW con más horas que la media de su curso (subconsulta)
SELECT m.codigo, m.nombre, m.horas
FROM modulos m
WHERE m.ciclo_codigo = 'IFCS03'
  AND m.curso = 2
  AND m.horas > (SELECT AVG(m2.horas)
                 FROM modulos m2
                 WHERE m2.ciclo_codigo = 'IFCS03' AND m2.curso = 2)
ORDER BY m.horas DESC;

-- 4. Horas semanales de cada curso de cada ciclo (deben salir 30)
SELECT ciclo_codigo, curso, SUM(horas_semana) AS horas_semana
FROM modulos
GROUP BY ciclo_codigo, curso
HAVING SUM(horas_semana) IS NOT NULL;

-- 5. Módulos que comparten DAW y DAM (mismo código, sin contar los optativos)
SELECT daw.codigo, daw.nombre
FROM modulos daw
WHERE daw.ciclo_codigo = 'IFCS03'
  AND daw.codigo <> 'CMO'
  AND daw.codigo IN (SELECT codigo FROM modulos WHERE ciclo_codigo = 'IFCS02');

-- 6. Empresas por sector (GROUP BY + ORDER BY con alias)
SELECT sector, COUNT(*) AS total
FROM empresas
GROUP BY sector
ORDER BY total DESC, sector;

-- 7. Empresas que colaboran con más de una familia (HAVING)
SELECT e.nombre, COUNT(*) AS familias
FROM empresas e
    INNER JOIN empresa_familia ef ON ef.empresa_id = e.id
GROUP BY e.id, e.nombre
HAVING COUNT(*) > 1;

-- 8. Empresas de seguros cuyo nombre contiene "Mutua" (LIKE)
SELECT nombre
FROM empresas
WHERE sector = 'Seguros' AND nombre LIKE '%Mutua%';

-- 9. Empresas de fuera de España (para Erasmus+)
SELECT nombre, pais
FROM empresas
WHERE pais NOT IN ('España', 'Sin indicar')
ORDER BY pais, nombre;

-- ---------------------------------------------------------------------
-- Vistas
-- ---------------------------------------------------------------------

-- Plan de estudios con el nombre del ciclo
CREATE OR REPLACE VIEW v_plan_estudios AS
SELECT c.siglas, c.nombre AS ciclo, m.curso, m.codigo, m.nombre AS modulo,
       m.horas, m.horas_semana
FROM modulos m
    INNER JOIN ciclos c ON c.codigo = m.ciclo_codigo;

-- Empresas con su familia (la usa el programa en Java)
CREATE OR REPLACE VIEW v_empresas_familia AS
SELECT e.id, e.nombre, e.sector, e.pais, f.nombre AS familia
FROM empresas e
    INNER JOIN empresa_familia ef ON ef.empresa_id = e.id
    INNER JOIN familias f ON f.id = ef.familia_id;

SELECT * FROM v_plan_estudios WHERE siglas = 'DAW' ORDER BY curso, horas DESC;
