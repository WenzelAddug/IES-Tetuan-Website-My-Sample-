<?php
// Funciones de ayuda (Tema 4: funciones y librerías)

// Escapa un texto para pintarlo en HTML (evita XSS, Tema 10)
function e($texto)
{
    return htmlspecialchars($texto, ENT_QUOTES, "UTF-8");
}

// Lee un campo del POST como texto
function campo($nombre)
{
    $valor = filter_input(INPUT_POST, $nombre, FILTER_UNSAFE_RAW);
    if ($valor === null || $valor === false) {
        return "";
    }
    return $valor;
}

// Cabecera HTML común, con el mismo CSS que la web
function cabeceraHtml($titulo)
{
    echo '<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>' . e($titulo) . ' | IES Tetuán de las Victorias</title>
    <link rel="icon" href="../img/favicon.png" type="image/png">
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body>
<main class="seccion">
    <div class="contenedor">
        <h1>' . e($titulo) . '</h1>';
}

function pieHtml()
{
    echo '        <p class="mt-4"><a class="boton--azul" href="../paginas/contacto.html">Volver al formulario</a> <a class="boton" href="../index.html">Ir al inicio</a></p>
    </div>
</main>
</body>
</html>';
}
