<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// Corregir las rutas a los archivos de PHPMailer
require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // 1. Recibe los datos del formulario
    $nombre = strip_tags(trim($_POST["nombre"]));
    $email_cliente = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL); // Renombrado para claridad
    $asunto = strip_tags(trim($_POST["asunto"]));
    $mensaje = strip_tags(trim($_POST["mensaje"]));

    // 2. Valida los datos (¡Muy importante para la seguridad!)
    $errores = array();
    if (empty($nombre)) {
        $errores[] = "El nombre es obligatorio.";
    }
    if (empty($email_cliente) || !filter_var($email_cliente, FILTER_VALIDATE_EMAIL)) { // Usar la variable renombrada
        $errores[] = "El email no es válido.";
    }
    if (empty($asunto)) {
        $errores[] = "El asunto es obligatorio.";
    }
    if (empty($mensaje)) {
        $errores[] = "El mensaje es obligatorio.";
    }

    if (!empty($errores)) {
        echo "<b>Se han producido los siguientes errores:</b><br>";
        foreach ($errores as $error) {
            echo $error . "<br>";
        }
        exit;
    }

    // 3. Configura PHPMailer
    $mail = new PHPMailer(true);

    try {
        // Configuración del servidor
        $mail->SMTPDebug = SMTP::DEBUG_OFF;
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'friasrodriguezmiguelivan@gmail.com'; // Tu correo (correo de la empresa)
        $mail->Password   = 'aoql bcfc lcfj pznd';  // ¡Pega aquí la contraseña de aplicación!
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $mail->Port       = 465;

        // Destinatarios
        $mail->setFrom('friasrodriguezmiguelivan@gmail.com', 'MiguelDev'); // Tu correo (correo de la empresa)
        $mail->addAddress('friasrodriguezmiguelivan@gmail.com');  // A ti mismo (correo de la empresa)

        // Contenido del correo
        $mail->isHTML(false);
        $mail->Subject = 'Nuevo mensaje de Shiny Girl: ' . $asunto;
        $mail->Body    = "De: " . $nombre . " (" . $email_cliente . ")\n\n" . "Mensaje:\n" . $mensaje; // Incluye el correo del cliente
        $mail->AltBody = "De: " . $nombre . " (" . $email_cliente . ")\n\n" . "Mensaje:\n" . $mensaje; // Incluye el correo del cliente

     $mail->send();
    header("Location: gracias.html");
    exit;
} catch (Exception $e) {
    echo "No se pudo enviar el mensaje. Error de PHPMailer: {$mail->ErrorInfo}";
}
} else {
    header("Location: incio.html");
    exit;
}
?>
