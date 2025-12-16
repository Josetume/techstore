<?php
session_start();
if (!isset($_SESSION['admin_logueado'])) {
    header("Location: login.php");
    exit();
}

include "conexion.php";

// Estadísticas mejoradas
$total_productos = $conn->query("SELECT COUNT(*) as total FROM productos")->fetch_assoc()['total'];
$total_stock = $conn->query("SELECT SUM(stock) as total FROM productos")->fetch_assoc()['total'];
$stock_bajo = $conn->query("SELECT COUNT(*) as total FROM productos WHERE stock <= 5 AND stock > 0")->fetch_assoc()['total'];
$sin_stock = $conn->query("SELECT COUNT(*) as total FROM productos WHERE stock = 0")->fetch_assoc()['total'];

// Valor total del inventario
$valor_inventario = $conn->query("SELECT SUM(precio * stock) as total FROM productos")->fetch_assoc()['total'];

// Productos más recientes
$productos_recientes = $conn->query("SELECT * FROM productos ORDER BY id DESC LIMIT 5");

// Categoría con más productos
$categoria_top = $conn->query("SELECT categoria, COUNT(*) as total FROM productos GROUP BY categoria ORDER BY total DESC LIMIT 1");
$top_cat = $categoria_top->num_rows > 0 ? $categoria_top->fetch_assoc() : null;
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - TechStore</title>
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
    <h1>📊 Panel Administrativo</h1>
    <p>Bienvenido, <strong><?= htmlspecialchars($_SESSION['admin_nombre']) ?></strong>. Aquí está el resumen de tu tienda.</p>
    
    <!-- ALERTAS DE STOCK -->
    <?php if ($stock_bajo > 0 || $sin_stock > 0): ?>
        <div class="alert-stock">
            <?php if ($sin_stock > 0): ?>
                <span class="alert-danger">⚠️ <?= $sin_stock ?> producto(s) sin stock</span>
            <?php endif; ?>
            
            <?php if ($stock_bajo > 0): ?>
                <span class="alert-warning">⚠️ <?= $stock_bajo ?> producto(s) con stock bajo</span>
            <?php endif; ?>
        </div>
    <?php endif; ?>
    
    <!-- ESTADÍSTICAS PRINCIPALES -->
    <div class="stats">
        <div class="stat-card">
            <div class="stat-icon">📦</div>
            <h3>Total Productos</h3>
            <p class="stat-number"><?= $total_productos ?></p>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon">📊</div>
            <h3>Stock Total</h3>
            <p class="stat-number"><?= number_format($total_stock) ?></p>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon">💰</div>
            <h3>Valor Inventario</h3>
            <p class="stat-number">S/<?= number_format($valor_inventario, 2) ?></p>
        </div>
        
        <?php if ($top_cat): ?>
        <div class="stat-card">
            <div class="stat-icon">🏆</div>
            <h3>Categoría Top</h3>
            <p class="stat-number" style="font-size: 24px;"><?= htmlspecialchars($top_cat['categoria']) ?></p>
            <small style="color: #6c757d;"><?= $top_cat['total'] ?> productos</small>
        </div>
        <?php endif; ?>
    </div>
    
    <!-- PRODUCTOS RECIENTES -->
    <?php if ($productos_recientes->num_rows > 0): ?>
    <div style="margin-top: 40px;">
        <h2 style="color: #2c3e50; margin-bottom: 20px; font-size: 24px;">📦 Productos Agregados Recientemente</h2>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Imagen</th>
                        <th>Nombre</th>
                        <th>Categoría</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    <?php while($row = $productos_recientes->fetch_assoc()): ?>
                    <tr>
                        <td><?= htmlspecialchars($row['id']) ?></td>
                        <td>
                            <img src="uploads/<?= htmlspecialchars($row['imagen']) ?>" 
                                 alt="<?= htmlspecialchars($row['nombre']) ?>" 
                                 width="60">
                        </td>
                        <td><?= htmlspecialchars($row['nombre']) ?></td>
                        <td><?= htmlspecialchars($row['categoria']) ?></td>
                        <td>S/<?= number_format($row['precio'], 2) ?></td>
                        <td>
                            <?php
                            $stock = $row['stock'];
                            if ($stock == 0) {
                                $clase = 'stock-agotado';
                                $texto = '❌ Agotado';
                            } elseif ($stock <= 5) {
                                $clase = 'stock-bajo';
                                $texto = "⚠️ $stock";
                            } else {
                                $clase = 'stock-ok';
                                $texto = "✅ $stock";
                            }
                            ?>
                            <span class="stock-badge <?= $clase ?>">
                                <?= $texto ?>
                            </span>
                        </td>
                        <td class="acciones">
                            <a href="update_product.php?id=<?= $row['id'] ?>" class="btn-editar">✏️ Editar</a>
                        </td>
                    </tr>
                    <?php endwhile; ?>
                </tbody>
            </table>
        </div>
        <div style="margin-top: 20px; text-align: center;">
            <a href="listaProductos.php" class="btn-filtrar">Ver Todos los Productos →</a>
        </div>
    </div>
    <?php endif; ?>
</div>

</body>
</html>