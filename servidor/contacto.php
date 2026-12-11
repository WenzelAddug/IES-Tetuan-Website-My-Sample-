<?php
// Procesa el formulario de paginas/contacto.html (Tema 3: formularios en PHP)
// Campos: nombre, email, telefono, asunto, mensaje, privacidad, web (trampa)

session_start(); // Tema 5: sesiones

require_once "conexion.php";
require_once "funciones.php";
require_once "Mensaje.php";

const SEGUNDOS_ENTRE_MENSAJES = 60;

// Solo acepto POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: ../paginas/contacto.html");
    exit;
}

// Si un bot ha rellenado el campo trampa, hago como que todo ha ido bien
if (campo("web") !== "") {
    cabeceraHtml("Mensaje enviado");
    echo "<div class=\"aviso aviso--exito\"><p>Gracias por escribirnos.</p></div>";
    pieHtml();
    exit;
}

// No dejo mandar mensajes seguidos desde la misma sesión
if (isset($_SESSION["ultimo_envio"]) && time() - $_SESSION["ultimo_envio"] < SEGUNDOS_ENTRE_MENSAJES) {
    cabeceraHtml("Espera un momento");
    echo "<div class=\"aviso aviso--atencion\"><p>Acabas de enviar un mensaje. Espera un minuto antes de mandar otro.</p></div>";
    pieHtml();
    exit;
}

$mensaje = new Mensaje(campo("nombre"), campo("email"), campo("telefono"), campo("asunto"), campo("mensaje"));

if (!$mensaje->validar(campo("privacidad"))) {
    cabeceraHtml("Revisa el formulario");
    echo "<div class=\"aviso aviso--error\"><p>Hay datos que no son correctos:</p><ul>";
    foreach ($mensaje->getErrores() as $error) {
        echo "<li>" . e($error) . "</li>";
    }
    echo "</ul></div>";
    pieHtml();
    exit;
}

try {
    $pdo = conectar();
    $mensaje->guardar($pdo);
    $_SESSION["ultimo_envio"] = time();

    cabeceraHtml("Mensaje enviado");
    echo "<div class=\"aviso aviso--exito\"><p>Gracias, " . e($mensaje->getNombre()) . ". Hemos recibido tu mensaje y te contestaremos lo antes posible.</p></div>";
} catch (PDOException $ex) {
    // No enseño el error real al usuario (Tema 10: seguridad)
    error_log($ex->getMessage());
    cabeceraHtml("No se ha podido enviar");
    echo "<div class=\"aviso aviso--error\"><p>Ha habido un problema al guardar el mensaje. Prueba más tarde o llámanos al 91 314 76 50.</p></div>";
}
pieHtml();
