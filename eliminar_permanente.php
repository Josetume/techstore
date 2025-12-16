<?php
session_start();
if (!isset($_SESSION['admin_logueado'])) {
    header("Location: login.php");
    exit();
}

include "conexion.php";

if (!isset($_GET['id']) || !is_numeric($_GET['id'])) {
    header("Location: papelera.php?error=ID inválido");
    exit();
}

$id = intval($_GET['id']);

// Obtener nombre de la imagen antes de eliminar
$stmt = $conn->prepare("SELECT imagen FROM papelera WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $producto = $result->fetch_assoc();
    $imagen = $producto['imagen'];
    
    // Eliminar el producto de la papelera
    $stmt_delete = $conn->prepare("DELETE FROM papelera WHERE id = ?");
    $stmt_delete->bind_param("i", $id);
    
    if ($stmt_delete->execute()) {
        // Eliminar la imagen del servidor
        if (file_exists("uploads/" . $imagen)) {
            unlink("uploads/" . $imagen);
        }
        header("Location: papelera.php?success=Producto eliminado permanentemente ✅");
    } else {
        header("Location: papelera.php?error=No se pudo eliminar el producto");
    }
    
    $stmt_delete->close();
} else {
    header("Location: papelera.php?error=Producto no encontrado en papelera");
}

$stmt->close();
$conn->close();
?>