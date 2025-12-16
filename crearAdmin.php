<?php
// Ejecuta este archivo UNA VEZ para crear tu usuario admin
include "conexion.php";

$nombre = "Administrador";
$usuario = "admin";
$password = password_hash("admin123", PASSWORD_DEFAULT);

$stmt = $conn->prepare("INSERT INTO admins (nombre, usuario, password) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $nombre, $usuario, $password);

if ($stmt->execute()) {
    echo "✅ Usuario admin creado correctamente<br>";
    echo "Usuario: admin<br>";
    echo "Contraseña: admin123<br>";
    echo "<br>⚠️ ELIMINA ESTE ARCHIVO después de ejecutarlo";
} else {
    echo "❌ Error: " . $conn->error;
}
?>