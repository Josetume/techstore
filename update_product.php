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

// Si es POST, actualizar
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $nombre = trim($_POST['nombre']);
    $categoria = trim($_POST['categoria']);
    $precio = floatval($_POST['precio']);
    $stock = intval($_POST['stock']);
    $descripcion = trim($_POST['descripcion']);
    
    // Validaciones
    if (empty($nombre) || empty($categoria) || empty($descripcion)) {
        header("Location: update_product.php?id=$id&error=Todos los campos son obligatorios");
        exit();
    }
    
    if ($precio < 0 || $stock < 0) {
        header("Location: update_product.php?id=$id&error=Precio y stock no pueden ser negativos");
        exit();
    }
    
    // Si se subió una nueva imagen
    if (isset($_FILES['imagen']) && $_FILES['imagen']['error'] == UPLOAD_ERR_OK) {
        $imagen = $_FILES['imagen']['name'];
        $tmp = $_FILES['imagen']['tmp_name'];
        $tamanio = $_FILES['imagen']['size'];
        
        $extension = strtolower(pathinfo($imagen, PATHINFO_EXTENSION));
        $extensiones_permitidas = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
        
        if (!in_array($extension, $extensiones_permitidas)) {
            header("Location: update_product.php?id=$id&error=Formato de imagen no válido (JPG, PNG, GIF, WEBP)");
            exit();
        }
        
        if ($tamanio > 5000000) {
            header("Location: update_product.php?id=$id&error=La imagen no debe superar 5MB");
            exit();
        }
        
        // Obtener imagen antigua para eliminarla
        $stmt_old = $conn->prepare("SELECT imagen FROM productos WHERE id = ?");
        $stmt_old->bind_param("i", $id);
        $stmt_old->execute();
        $old_image = $stmt_old->get_result()->fetch_assoc()['imagen'];
        
        $nombreUnico = uniqid() . '_' . time() . '.' . $extension;
        
        if (move_uploaded_file($tmp, "uploads/" . $nombreUnico)) {
            // Eliminar imagen antigua
            if (file_exists("uploads/" . $old_image)) {
                unlink("uploads/" . $old_image);
            }
            
            // Actualizar con nueva imagen
            $stmt = $conn->prepare("UPDATE productos SET nombre=?, categoria=?, precio=?, stock=?, descripcion=?, imagen=? WHERE id=?");
            $stmt->bind_param("ssdissi", $nombre, $categoria, $precio, $stock, $descripcion, $nombreUnico, $id);
        } else {
            header("Location: update_product.php?id=$id&error=Error al subir la imagen");
            exit();
        }
    } else {
        // Actualizar sin cambiar imagen
        $stmt = $conn->prepare("UPDATE productos SET nombre=?, categoria=?, precio=?, stock=?, descripcion=? WHERE id=?");
        $stmt->bind_param("ssdisi", $nombre, $categoria, $precio, $stock, $descripcion, $id);
    }
    
    if ($stmt->execute()) {
        header("Location: listaProductos.php?success=Producto actualizado correctamente ✅");
        exit();
    } else {
        header("Location: update_product.php?id=$id&error=Error al actualizar producto");
        exit();
    }
}

// Obtener datos del producto
$stmt = $conn->prepare("SELECT * FROM productos WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows == 0) {
    header("Location: listaProductos.php?error=Producto no encontrado");
    exit();
}

$producto = $result->fetch_assoc();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Editar Producto - TechStore</title>
    <link rel="stylesheet" href="../indexAdmin.css">
</head>
<body>

<div class="sidebar">
    <h2>TechStore Admin</h2>
    <a href="indexAdmin.php">📊 Dashboard</a>
    <a href="agregarProducto.php">➕ Agregar Producto</a>
    <a href="listaProductos.php">📦 Productos</a>
    <a href="papelera.php">🗑️ Papelera</a>
    <a href="logout.php">🚪 Cerrar Sesión</a>
</div>

<div class="content">
    <h1>✏️ Editar Producto</h1>
    <p>Modifica la información del producto <strong>"<?= htmlspecialchars($producto['nombre']) ?>"</strong></p>

    <?php if (isset($_GET['error'])): ?>
        <div class="error-message">❌ <?= htmlspecialchars($_GET['error']) ?></div>
    <?php endif; ?>

    <form action="" method="POST" enctype="multipart/form-data" class="form-producto">
        <label>📝 Nombre del Producto:</label>
        <input type="text" 
               name="nombre" 
               value="<?= htmlspecialchars($producto['nombre']) ?>" 
               placeholder="Nombre del producto"
               required>

        <label>📂 Categoría:</label>
        <select name="categoria" required>
            <optgroup label="🔧 Componentes PC">
                <option value="Procesadores" <?= $producto['categoria'] == 'Procesadores' ? 'selected' : '' ?>>💻 Procesadores</option>
                <option value="Tarjetas Gráficas" <?= $producto['categoria'] == 'Tarjetas Gráficas' ? 'selected' : '' ?>>🎮 Tarjetas Gráficas</option>
                <option value="Placas Madre" <?= $producto['categoria'] == 'Placas Madre' ? 'selected' : '' ?>>⚡ Placas Madre</option>
                <option value="Memoria RAM" <?= $producto['categoria'] == 'Memoria RAM' ? 'selected' : '' ?>>🧠 Memoria RAM</option>
                <option value="Discos SSD" <?= $producto['categoria'] == 'Discos SSD' ? 'selected' : '' ?>>💾 Discos SSD</option>
                <option value="Discos HDD" <?= $producto['categoria'] == 'Discos HDD' ? 'selected' : '' ?>>💽 Discos HDD</option>
                <option value="Fuentes de Poder" <?= $producto['categoria'] == 'Fuentes de Poder' ? 'selected' : '' ?>>🔌 Fuentes de Poder</option>
                <option value="Gabinetes" <?= $producto['categoria'] == 'Gabinetes' ? 'selected' : '' ?>>🖥️ Gabinetes</option>
                <option value="Refrigeración" <?= $producto['categoria'] == 'Refrigeración' ? 'selected' : '' ?>>❄️ Refrigeración</option>
            </optgroup>
            
            <optgroup label="🖱️ Periféricos">
                <option value="Teclados" <?= $producto['categoria'] == 'Teclados' ? 'selected' : '' ?>>⌨️ Teclados</option>
                <option value="Mouse" <?= $producto['categoria'] == 'Mouse' ? 'selected' : '' ?>>🖱️ Mouse</option>
                <option value="Monitores" <?= $producto['categoria'] == 'Monitores' ? 'selected' : '' ?>>🖥️ Monitores</option>
                <option value="Auriculares" <?= $producto['categoria'] == 'Auriculares' ? 'selected' : '' ?>>🎧 Auriculares</option>
                <option value="Webcams" <?= $producto['categoria'] == 'Webcams' ? 'selected' : '' ?>>📷 Webcams</option>
                <option value="Micrófonos" <?= $producto['categoria'] == 'Micrófonos' ? 'selected' : '' ?>>🎤 Micrófonos</option>
            </optgroup>
            
            <optgroup label="🌐 Redes">
                <option value="Tarjetas de Red" <?= $producto['categoria'] == 'Tarjetas de Red' ? 'selected' : '' ?>>📡 Tarjetas de Red</option>
                <option value="Routers" <?= $producto['categoria'] == 'Routers' ? 'selected' : '' ?>>📶 Routers</option>
                <option value="Switches" <?= $producto['categoria'] == 'Switches' ? 'selected' : '' ?>>🔀 Switches</option>
                <option value="Adaptadores WiFi" <?= $producto['categoria'] == 'Adaptadores WiFi' ? 'selected' : '' ?>>📶 Adaptadores WiFi</option>
            </optgroup>
            
            <optgroup label="🔊 Audio">
                <option value="Parlantes" <?= $producto['categoria'] == 'Parlantes' ? 'selected' : '' ?>>🔊 Parlantes</option>
                <option value="Tarjetas de Sonido" <?= $producto['categoria'] == 'Tarjetas de Sonido' ? 'selected' : '' ?>>🎵 Tarjetas de Sonido</option>
                <option value="Amplificadores" <?= $producto['categoria'] == 'Amplificadores' ? 'selected' : '' ?>>🔉 Amplificadores</option>
            </optgroup>
            
            <optgroup label="🎮 Gaming">
                <option value="Controles" <?= $producto['categoria'] == 'Controles' ? 'selected' : '' ?>>🎮 Controles</option>
                <option value="Volantes" <?= $producto['categoria'] == 'Volantes' ? 'selected' : '' ?>>🏎️ Volantes</option>
                <option value="Sillas Gaming" <?= $producto['categoria'] == 'Sillas Gaming' ? 'selected' : '' ?>>🪑 Sillas Gaming</option>
            </optgroup>
            
            <optgroup label="🔌 Accesorios">
                <option value="Cables y Adaptadores" <?= $producto['categoria'] == 'Cables y Adaptadores' ? 'selected' : '' ?>>🔌 Cables y Adaptadores</option>
                <option value="Pasta Térmica" <?= $producto['categoria'] == 'Pasta Térmica' ? 'selected' : '' ?>>🧴 Pasta Térmica</option>
                <option value="Luces RGB" <?= $producto['categoria'] == 'Luces RGB' ? 'selected' : '' ?>>💡 Luces RGB</option>
                <option value="Hubs USB" <?= $producto['categoria'] == 'Hubs USB' ? 'selected' : '' ?>>🔄 Hubs USB</option>
                <option value="Soportes" <?= $producto['categoria'] == 'Soportes' ? 'selected' : '' ?>>🗜️ Soportes</option>
            </optgroup>
        </select>

        <label>💵 Precio (S/):</label>
        <input type="number" 
               step="0.01" 
               name="precio" 
               value="<?= $producto['precio'] ?>" 
               placeholder="0.00"
               required 
               min="0">

        <label>📦 Stock (Cantidad disponible):</label>
        <input type="number" 
               name="stock" 
               value="<?= $producto['stock'] ?>" 
               placeholder="0"
               required 
               min="0">

        <label>📄 Descripción:</label>
        <textarea name="descripcion" 
                  rows="5" 
                  placeholder="Descripción detallada del producto..."
                  required><?= htmlspecialchars($producto['descripcion']) ?></textarea>

        <label>🖼️ Imagen Actual:</label>
        <div style="margin-bottom: 20px;">
            <img src="uploads/<?= htmlspecialchars($producto['imagen']) ?>" 
                 width="200" 
                 style="border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border: 2px solid #e9ecef;">
        </div>

        <label>🖼️ Cambiar Imagen (Opcional):</label>
        <small style="color: #6c757d; display: block; margin-bottom: 10px;">
            Solo selecciona una imagen si deseas cambiar la actual • Formatos: JPG, PNG, GIF, WEBP • Máx: 5MB
        </small>
        <input type="file" 
               name="imagen" 
               accept="image/*">

        <div style="margin-top: 30px; display: flex; gap: 10px;">
            <button type="submit">💾 Guardar Cambios</button>
            <a href="listaProductos.php" class="btn-cancelar">❌ Cancelar</a>
        </div>
    </form>
</div>

</body>
</html>