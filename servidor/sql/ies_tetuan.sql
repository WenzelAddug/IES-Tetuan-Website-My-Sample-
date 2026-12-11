-- Base de datos para el formulario de contacto
-- Importar en phpMyAdmin (XAMPP)

CREATE DATABASE IF NOT EXISTS ies_tetuan CHARACTER SET utf8mb4 COLLATE utf8mb4_spanish_ci;
USE ies_tetuan;

CREATE TABLE IF NOT EXISTS mensajes (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL,
    email VARCHAR(150) NOT NULL,
    telefono VARCHAR(9) NOT NULL DEFAULT '',
    asunto ENUM('informacion', 'secretaria', 'empresas', 'otro') NOT NULL,
    texto TEXT NOT NULL,
    fecha DATETIME NOT NULL
);
