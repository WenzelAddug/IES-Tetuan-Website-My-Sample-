<?php
// Conexión a la base de datos con PDO (Tema 8)
// Cambia estos datos por los de tu XAMPP

define("BD_HOST", "localhost");
define("BD_NOMBRE", "ies_tetuan");
define("BD_USUARIO", "root");
define("BD_CLAVE", "");

function conectar()
{
    $dsn = "mysql:host=" . BD_HOST . ";dbname=" . BD_NOMBRE . ";charset=utf8mb4";
    $opciones = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false
    ];
    return new PDO($dsn, BD_USUARIO, BD_CLAVE, $opciones);
}
