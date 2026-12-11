<?php
// Clase Mensaje: un mensaje del formulario de contacto (Tema 7, POO en PHP)

class Mensaje
{
    const ASUNTOS = ["informacion", "secretaria", "empresas", "otro"];
    const MIN_MENSAJE = 10;
    const MAX_MENSAJE = 1000;

    private $nombre;
    private $email;
    private $telefono;
    private $asunto;
    private $texto;
    private $errores = [];

    public function __construct($nombre, $email, $telefono, $asunto, $texto)
    {
        $this->nombre = trim($nombre);
        $this->email = trim($email);
        $this->telefono = str_replace(" ", "", trim($telefono));
        $this->asunto = $asunto;
        $this->texto = trim($texto);
    }

    // Valida los datos con las mismas reglas que js/contacto.js
    public function validar($privacidad)
    {
        $this->errores = [];

        if (!preg_match("/^[\p{L}' -]{3,80}$/u", $this->nombre)) {
            $this->errores["nombre"] = "Escribe tu nombre (solo letras, mínimo 3).";
        }
        if (filter_var($this->email, FILTER_VALIDATE_EMAIL) === false) {
            $this->errores["email"] = "El correo no es válido.";
        }
        if ($this->telefono != "" && !preg_match("/^[6-9][0-9]{8}$/", $this->telefono)) {
            $this->errores["telefono"] = "El teléfono tiene que tener 9 cifras.";
        }
        if (!in_array($this->asunto, self::ASUNTOS)) {
            $this->errores["asunto"] = "Elige un asunto de la lista.";
        }
        $largo = mb_strlen($this->texto);
        if ($largo < self::MIN_MENSAJE || $largo > self::MAX_MENSAJE) {
            $this->errores["mensaje"] = "El mensaje tiene que tener entre " . self::MIN_MENSAJE . " y " . self::MAX_MENSAJE . " caracteres.";
        }
        if ($privacidad !== "si") {
            $this->errores["privacidad"] = "Tienes que aceptar el uso de tus datos.";
        }

        return count($this->errores) == 0;
    }

    public function getErrores()
    {
        return $this->errores;
    }

    public function getNombre()
    {
        return $this->nombre;
    }

    // Guarda el mensaje con una consulta preparada (evita la inyección SQL)
    public function guardar($pdo)
    {
        $sql = "INSERT INTO mensajes (nombre, email, telefono, asunto, texto, fecha)
                VALUES (:nombre, :email, :telefono, :asunto, :texto, NOW())";
        $consulta = $pdo->prepare($sql);
        return $consulta->execute([
            ":nombre" => $this->nombre,
            ":email" => $this->email,
            ":telefono" => $this->telefono,
            ":asunto" => $this->asunto,
            ":texto" => $this->texto
        ]);
    }
}
