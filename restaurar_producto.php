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

// Obtener producto de papelera
$stmt = $conn->prepare("SELECT * FROM papelera WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$producto = $stmt->get_result()->fetch_assoc();

if (!$producto) {
    header("Location: papelera.php?error=Producto no encontrado en papelera");
    exit();
}

// Insertar de vuelta en productos
$stmt_insert = $conn->prepare("INSERT INTO productos (id, nombre, categoria, precio, stock, descripcion, imagen) VALUES (?, ?, ?, ?, ?, ?, ?)");
$stmt_insert->bind_param("issdiss",
    $producto['id'],
    $producto['nombre'],
    $producto['categoria'],
    $producto['precio'],
    $producto['stock'],
    $producto['descripcion'],
    $producto['imagen']
);

if ($stmt_insert->execute()) {
    // Eliminar de papelera
    $stmt_delete = $conn->prepare("DELETE FROM papelera WHERE id = ?");
    $stmt_delete->bind_param("i", $id);
    $stmt_delete->execute();
    
    header("Location: listaProductos.php?success=Producto restaurado correctamente ✅");
} else {
    header("Location: papelera.php?error=Error al restaurar producto");
}

$stmt_insert->close();
$conn->close();
?>