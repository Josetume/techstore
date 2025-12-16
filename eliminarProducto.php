<?php
session_start();
if (!isset($_SESSION['admin_logueado'])) {
    header("Location: login.php");
    exit();
}

include "conexion.php";

if (!isset($_GET['id']) || !is_numeric($_GET['id'])) {
    header("Location: listaProductos.php?error=ID inválido");
    exit();
}

$id = intval($_GET['id']);

// Obtener el nombre de la imagen antes de eliminar
$stmt = $conn->prepare("SELECT imagen FROM productos WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $producto = $result->fetch_assoc();
    $imagen = $producto['imagen'];
    
    // Eliminar el producto
    $stmt_delete = $conn->prepare("DELETE FROM productos WHERE id = ?");
    $stmt_delete->bind_param("i", $id);
    
    if ($stmt_delete->execute()) {
        // Eliminar la imagen del servidor
        if (file_exists("uploads/" . $imagen)) {
            unlink("uploads/" . $imagen);
        }
        header("Location: listaProductos.php?success=Producto eliminado correctamente");
    } else {
        header("Location: listaProductos.php?error=No se pudo eliminar el producto");
    }
    
    $stmt_delete->close();
} else {
    header("Location: listaProductos.php?error=Producto no encontrado");
}

$stmt->close();
$conn->close();
?>