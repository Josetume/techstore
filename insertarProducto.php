<?php
session_start();
if (!isset($_SESSION['admin_logueado'])) {
    header("Location: login.php");
    exit();
}

include "conexion.php";

// Validar que se recibieron todos los datos
if (!isset($_POST['nombre']) || !isset($_FILES['imagen'])) {
    header("Location: agregarProducto.php?error=Datos incompletos");
    exit();
}

$nombre = trim($_POST['nombre']);
$categoria = trim($_POST['categoria']);
$precio = floatval($_POST['precio']);
$stock = intval($_POST['stock']);
$descripcion = trim($_POST['descripcion']);

// Validar campos vacíos
if (empty($nombre) || empty($categoria) || empty($descripcion)) {
    header("Location: agregarProducto.php?error=Todos los campos son obligatorios");
    exit();
}

// Validar valores numéricos
if ($precio < 0) {
    header("Location: agregarProducto.php?error=El precio no puede ser negativo");
    exit();
}

if ($stock < 0) {
    header("Location: agregarProducto.php?error=El stock no puede ser negativo");
    exit();
}

// Validar imagen
$imagen = $_FILES['imagen']['name'];
$tmp = $_FILES['imagen']['tmp_name'];
$error_imagen = $_FILES['imagen']['error'];
$tamanio = $_FILES['imagen']['size'];

if ($error_imagen !== UPLOAD_ERR_OK) {
    $mensajes_error = [
        UPLOAD_ERR_INI_SIZE => 'La imagen supera el tamaño máximo permitido por el servidor',
        UPLOAD_ERR_FORM_SIZE => 'La imagen supera el tamaño máximo del formulario',
        UPLOAD_ERR_PARTIAL => 'La imagen se subió parcialmente',
        UPLOAD_ERR_NO_FILE => 'No se seleccionó ninguna imagen',
        UPLOAD_ERR_NO_TMP_DIR => 'Falta la carpeta temporal',
        UPLOAD_ERR_CANT_WRITE => 'Error al escribir en disco',
        UPLOAD_ERR_EXTENSION => 'Una extensión PHP detuvo la subida'
    ];
    $mensaje = isset($mensajes_error[$error_imagen]) ? $mensajes_error[$error_imagen] : 'Error desconocido al subir imagen';
    header("Location: agregarProducto.php?error=" . urlencode($mensaje));
    exit();
}

// Validar extensión
$extension = strtolower(pathinfo($imagen, PATHINFO_EXTENSION));
$extensiones_permitidas = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

if (!in_array($extension, $extensiones_permitidas)) {
    header("Location: agregarProducto.php?error=Solo se permiten imágenes JPG, PNG, GIF o WEBP");
    exit();
}

// Validar tamaño (máximo 5MB)
if ($tamanio > 5000000) {
    header("Location: agregarProducto.php?error=La imagen no debe superar 5MB");
    exit();
}

// Validar tipo MIME real del archivo
$finfo = finfo_open(FILEINFO_MIME_TYPE);
$mime_type = finfo_file($finfo, $tmp);
finfo_close($finfo);

$mime_permitidos = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
if (!in_array($mime_type, $mime_permitidos)) {
    header("Location: agregarProducto.php?error=El archivo no es una imagen válida");
    exit();
}

// Crear nombre único para la imagen
$nombreUnico = uniqid() . '_' . time() . '.' . $extension;

// Crear carpeta uploads si no existe
if (!file_exists('uploads')) {
    if (!mkdir('uploads', 0777, true)) {
        header("Location: agregarProducto.php?error=No se pudo crear la carpeta de uploads");
        exit();
    }
}

// Mover archivo
if (!move_uploaded_file($tmp, "uploads/" . $nombreUnico)) {
    header("Location: agregarProducto.php?error=No se pudo guardar la imagen en el servidor");
    exit();
}

// Insertar en base de datos con prepared statement
$stmt = $conn->prepare("INSERT INTO productos (nombre, categoria, precio, stock, descripcion, imagen) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssdiss", $nombre, $categoria, $precio, $stock, $descripcion, $nombreUnico);

if ($stmt->execute()) {
    $producto_id = $conn->insert_id;
    header("Location: listaProductos.php?success=Producto agregado correctamente ✅ (ID: #$producto_id)");
} else {
    // Si falla, eliminar la imagen subida
    if (file_exists("uploads/" . $nombreUnico)) {
        unlink("uploads/" . $nombreUnico);
    }
    header("Location: agregarProducto.php?error=Error al guardar en la base de datos: " . urlencode($conn->error));
}

$stmt->close();
$conn->close();
?>