-- =====================================================================
-- Base de datos del IES Tetuán de las Victorias
-- 1º DAW · Bases de Datos: diseño físico (DDL) en MySQL
-- Autor: Wenzel Addug
--
-- Modelo:
--   familias 1 --- N ciclos 1 --- N modulos
--   empresas N --- M familias   (tabla intermedia empresa_familia)
--   auditoria_empresas: la rellena un trigger (ver 04_programacion.sql)
-- =====================================================================

DROP DATABASE IF EXISTS tetuan_centro;
CREATE DATABASE tetuan_centro CHARACTER SET utf8mb4 COLLATE utf8mb4_spanish_ci;
USE tetuan_centro;

CREATE TABLE familias (
    id      TINYINT UNSIGNED AUTO_INCREMENT,
    nombre  VARCHAR(60) NOT NULL,
    desde   YEAR NOT NULL,              -- año en que empezó en el centro
    email   VARCHAR(80),
    CONSTRAINT pk_familias PRIMARY KEY (id),
    CONSTRAINT uq_familias_nombre UNIQUE (nombre)
);

CREATE TABLE ciclos (
    codigo      VARCHAR(10),
    siglas      VARCHAR(6) NOT NULL,
    nombre      VARCHAR(120) NOT NULL,
    grado       ENUM('Básico', 'Medio', 'Superior') NOT NULL,
    modalidad   VARCHAR(30) NOT NULL DEFAULT 'Dual general',
    horas       SMALLINT UNSIGNED NOT NULL DEFAULT 2000,
    horas_empresa SMALLINT UNSIGNED NOT NULL,
    familia_id  TINYINT UNSIGNED NOT NULL,
    CONSTRAINT pk_ciclos PRIMARY KEY (codigo),
    CONSTRAINT uq_ciclos_siglas UNIQUE (siglas),
    CONSTRAINT fk_ciclos_familias FOREIGN KEY (familia_id)
        REFERENCES familias (id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT ck_ciclos_horas CHECK (horas_empresa < horas)
);

CREATE TABLE modulos (
    id            SMALLINT UNSIGNED AUTO_INCREMENT,
    ciclo_codigo  VARCHAR(10) NOT NULL,
    codigo        VARCHAR(6) NOT NULL,     -- código oficial (CMO = optativo del centro)
    nombre        VARCHAR(120) NOT NULL,
    horas         SMALLINT UNSIGNED NOT NULL,
    curso         TINYINT UNSIGNED NOT NULL,
    horas_semana  TINYINT UNSIGNED,        -- NULL en el proyecto intermodular
    CONSTRAINT pk_modulos PRIMARY KEY (id),
    CONSTRAINT fk_modulos_ciclos FOREIGN KEY (ciclo_codigo)
        REFERENCES ciclos (codigo) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT ck_modulos_curso CHECK (curso IN (1, 2))
);

CREATE TABLE empresas (
    id      SMALLINT UNSIGNED AUTO_INCREMENT,
    nombre  VARCHAR(120) NOT NULL,
    sector  VARCHAR(40) NOT NULL,
    pais    VARCHAR(30) NOT NULL DEFAULT 'España',
    CONSTRAINT pk_empresas PRIMARY KEY (id),
    CONSTRAINT uq_empresas_nombre UNIQUE (nombre)
);

-- Relación N:M: una empresa puede colaborar con varias familias
CREATE TABLE empresa_familia (
    empresa_id  SMALLINT UNSIGNED,
    familia_id  TINYINT UNSIGNED,
    CONSTRAINT pk_empresa_familia PRIMARY KEY (empresa_id, familia_id),
    CONSTRAINT fk_ef_empresas FOREIGN KEY (empresa_id)
        REFERENCES empresas (id) ON DELETE CASCADE,
    CONSTRAINT fk_ef_familias FOREIGN KEY (familia_id)
        REFERENCES familias (id) ON DELETE CASCADE
);

-- Registro de altas y bajas de empresas (lo rellenan los triggers)
CREATE TABLE auditoria_empresas (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    accion     ENUM('ALTA', 'BAJA') NOT NULL,
    empresa    VARCHAR(120) NOT NULL,
    usuario    VARCHAR(80) NOT NULL,
    fecha      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX ix_modulos_ciclo_curso ON modulos (ciclo_codigo, curso);
