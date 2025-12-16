<?php
session_start();
if (!isset($_SESSION['admin_logueado'])) {
    header("Location: login.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Agregar Producto - TechStore</title>
    <link rel="stylesheet" href="../indexAdmin.css">
</head>
<body>

<div class="sidebar">
<div class="sidebar-header logo-only">
    <img src="logo.png" alt="TechStore Logo">
</div>
    <a href="indexAdmin.php">📊 Dashboard</a>
    <a href="agregarProducto.php">➕ Agregar Producto</a>
    <a href="listaProductos.php">📦 Productos</a>
    <a href="papelera.php">🗑️ Papelera</a>
    <a href="logout.php">🚪 Cerrar Sesión</a>
</div>

<div class="content">
    <h1>➕ Agregar Nuevo Producto</h1>
    <p>Completa el formulario para agregar un nuevo producto al inventario.</p>

    <?php if (isset($_GET['error'])): ?>
        <div class="error-message">❌ <?= htmlspecialchars($_GET['error']) ?></div>
    <?php endif; ?>

    <form action="insertarProducto.php" method="POST" enctype="multipart/form-data" class="form-producto">
        <label>📝 Nombre del Producto:</label>
        <input type="text" 
               name="nombre" 
               placeholder="Ej: Intel Core i9-13900K"
               required>

        <label>📂 Categoría:</label>
        <select name="categoria" required>
            <option value="">-- Seleccionar Categoría --</option>
            
            <optgroup label="🔧 Componentes PC">
                <option value="Procesadores">💻 Procesadores (CPU)</option>
                <option value="Tarjetas Gráficas">🎮 Tarjetas Gráficas (GPU)</option>
                <option value="Placas Madre">⚡ Placas Madre (Motherboard)</option>
                <option value="Memoria RAM">🧠 Memoria RAM</option>
                <option value="Discos SSD">💾 Discos SSD</option>
                <option value="Discos HDD">💽 Discos HDD</option>
                <option value="Fuentes de Poder">🔌 Fuentes de Poder (PSU)</option>
                <option value="Gabinetes">🖥️ Gabinetes (Case)</option>
                <option value="Refrigeración">❄️ Refrigeración (Aire/Líquida)</option>
            </optgroup>
            
            <optgroup label="🖱️ Periféricos">
                <option value="Teclados">⌨️ Teclados</option>
                <option value="Mouse">🖱️ Mouse</option>
                <option value="Monitores">🖥️ Monitores</option>
                <option value="Auriculares">🎧 Auriculares</option>
                <option value="Webcams">📷 Webcams</option>
                <option value="Micrófonos">🎤 Micrófonos</option>
            </optgroup>
            
            <optgroup label="🌐 Redes">
                <option value="Tarjetas de Red">📡 Tarjetas de Red</option>
                <option value="Routers">📶 Routers</option>
                <option value="Switches">🔀 Switches</option>
                <option value="Adaptadores WiFi">📶 Adaptadores WiFi</option>
            </optgroup>
            
            <optgroup label="🔊 Audio y Sonido">
                <option value="Parlantes">🔊 Parlantes</option>
                <option value="Tarjetas de Sonido">🎵 Tarjetas de Sonido</option>
                <option value="Amplificadores">🔉 Amplificadores</option>
            </optgroup>
            
            <optgroup label="🎮 Gaming">
                <option value="Controles">🎮 Controles / Joysticks</option>
                <option value="Volantes">🏎️ Volantes de Carreras</option>
                <option value="Sillas Gaming">🪑 Sillas Gaming</option>
            </optgroup>
            
            <optgroup label="🔌 Accesorios">
                <option value="Cables y Adaptadores">🔌 Cables y Adaptadores</option>
                <option value="Pasta Térmica">🧴 Pasta Térmica</option>
                <option value="Luces RGB">💡 Luces RGB / Tiras LED</option>
                <option value="Hubs USB">🔄 Hubs USB</option>
                <option value="Soportes">🗜️ Soportes y Brazos</option>
            </optgroup>
        </select>

        <label>💵 Precio (S/):</label>
        <input type="number" 
               step="0.01" 
               name="precio" 
               placeholder="Ej: 1499.99"
               required 
               min="0">

        <label>📦 Stock (Cantidad disponible):</label>
        <input type="number" 
               name="stock" 
               placeholder="Ej: 15"
               required 
               min="0">

        <label>📄 Descripción del Producto:</label>
        <textarea name="descripcion" 
                  rows="5" 
                  placeholder="Escribe las características principales del producto..."
                  required></textarea>

        <label>🖼️ Imagen del Producto:</label>
        <small style="color: #6c757d; display: block; margin-bottom: 10px;">
            Formatos permitidos: JPG, PNG, GIF, WEBP • Tamaño máximo: 5MB
        </small>
        <input type="file" 
               name="imagen" 
               accept="image/*" 
               required>

        <div style="margin-top: 30px;">
            <button type="submit">💾 Guardar Producto</button>
            <a href="listaProductos.php" class="btn-cancelar">❌ Cancelar</a>
        </div>
    </form>
</div>

</body>
</html>