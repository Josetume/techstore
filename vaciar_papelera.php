<?php
session_start();
if (!isset($_SESSION['admin_logueado'])) {
    header("Location: login.php");
    exit();
}

include "conexion.php";

// Obtener todas las imágenes de la papelera
$result = $conn->query("SELECT imagen FROM papelera");

if ($result->num_rows > 0) {
    $imagenes_eliminadas = 0;
    
    // Eliminar todas las imágenes del servidor
    while ($row = $result->fetch_assoc()) {
        $ruta_imagen = "uploads/" . $row['imagen'];
        if (file_exists($ruta_imagen)) {
            if (unlink($ruta_imagen)) {
                $imagenes_eliminadas++;
            }
        }
    }
    
    // Vaciar la tabla papelera
    if ($conn->query("DELETE FROM papelera")) {
        $productos_eliminados = $conn->affected_rows;
        header("Location: papelera.php?success=Papelera vaciada correctamente ✅ ($productos_eliminados productos y $imagenes_eliminadas imágenes eliminadas)");
    } else {
        header("Location: papelera.php?error=Error al vaciar la papelera");
    }
} else {
    header("Location: papelera.php?error=La papelera ya está vacía");
}

$conn->close();
?>