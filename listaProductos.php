<?php
session_start();
if (!isset($_SESSION['admin_logueado'])) {
    header("Location: login.php");
    exit();
}

include "conexion.php";

// Variables de búsqueda y filtros
$busqueda = isset($_GET['buscar']) ? $_GET['buscar'] : '';
$categoria_filtro = isset($_GET['categoria']) ? $_GET['categoria'] : '';
$orden = isset($_GET['orden']) ? $_GET['orden'] : 'id_desc';

// Construir query SQL
$sql = "SELECT * FROM productos WHERE 1=1";

if (!empty($busqueda)) {
    $busqueda_safe = $conn->real_escape_string($busqueda);
    $sql .= " AND (nombre LIKE '%$busqueda_safe%' OR descripcion LIKE '%$busqueda_safe%')";
}

if (!empty($categoria_filtro)) {
    $categoria_safe = $conn->real_escape_string($categoria_filtro);
    $sql .= " AND categoria = '$categoria_safe'";
}

// Ordenamiento
switch($orden) {
    case 'nombre_asc':
        $sql .= " ORDER BY nombre ASC";
        break;
    case 'nombre_desc':
        $sql .= " ORDER BY nombre DESC";
        break;
    case 'precio_asc':
        $sql .= " ORDER BY precio ASC";
        break;
    case 'precio_desc':
        $sql .= " ORDER BY precio DESC";
        break;
    case 'stock_asc':
        $sql .= " ORDER BY stock ASC";
        break;
    case 'stock_desc':
        $sql .= " ORDER BY stock DESC";
        break;
    case 'id_desc':
    default:
        $sql .= " ORDER BY id DESC";
        break;
}

$result = $conn->query($sql);

// Obtener categorías para el filtro
$categorias = $conn->query("SELECT DISTINCT categoria FROM productos ORDER BY categoria");

// Estadísticas rápidas
$total_resultados = $result->num_rows;
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lista de Productos - TechStore</title>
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
    <h1>📦 Gestión de Productos</h1>
    <p>Administra, busca y filtra todos los productos de tu inventario.</p>

    <?php if (isset($_GET['success'])): ?>
        <div class="success-message">✅ <?= htmlspecialchars($_GET['success']) ?></div>
    <?php endif; ?>

    <?php if (isset($_GET['error'])): ?>
        <div class="error-message">❌ <?= htmlspecialchars($_GET['error']) ?></div>
    <?php endif; ?>

    <!-- FILTROS Y BÚSQUEDA MEJORADOS -->
    <div class="filters-container">
        <form method="GET" class="filters-form">
            <div class="filter-group">
                <input type="text" 
                       name="buscar" 
                       placeholder="🔍 Buscar producto por nombre o descripción..." 
                       value="<?= htmlspecialchars($busqueda) ?>"
                       class="search-input">
            </div>

            <div class="filter-group">
                <select name="categoria" class="filter-select">
                    <option value="">📂 Todas las categorías</option>
                    <?php while($cat = $categorias->fetch_assoc()): ?>
                        <option value="<?= htmlspecialchars($cat['categoria']) ?>"
                                <?= $categoria_filtro == $cat['categoria'] ? 'selected' : '' ?>>
                            <?= htmlspecialchars($cat['categoria']) ?>
                        </option>
                    <?php endwhile; ?>
                </select>
            </div>

            <div class="filter-group">
                <select name="orden" class="filter-select">
                    <option value="id_desc" <?= $orden == 'id_desc' ? 'selected' : '' ?>>🆕 Más recientes</option>
                    <option value="nombre_asc" <?= $orden == 'nombre_asc' ? 'selected' : '' ?>>🔤 Nombre A-Z</option>
                    <option value="nombre_desc" <?= $orden == 'nombre_desc' ? 'selected' : '' ?>>🔤 Nombre Z-A</option>
                    <option value="precio_asc" <?= $orden == 'precio_asc' ? 'selected' : '' ?>>💵 Precio: Menor a Mayor</option>
                    <option value="precio_desc" <?= $orden == 'precio_desc' ? 'selected' : '' ?>>💵 Precio: Mayor a Menor</option>
                    <option value="stock_asc" <?= $orden == 'stock_asc' ? 'selected' : '' ?>>📦 Stock: Menor primero</option>
                    <option value="stock_desc" <?= $orden == 'stock_desc' ? 'selected' : '' ?>>📦 Stock: Mayor primero</option>
                </select>
            </div>

            <button type="submit" class="btn-filtrar">🔍 Filtrar</button>
            <a href="listaProductos.php" class="btn-limpiar">🔄 Limpiar</a>
        </form>
        
        <div style="margin-top: 15px; color: #6c757d; font-size: 14px;">
            📊 Mostrando <strong><?= $total_resultados ?></strong> producto(s)
        </div>
    </div>

    <!-- ALERTAS DE STOCK BAJO -->
    <?php
    $stock_bajo = $conn->query("SELECT COUNT(*) as total FROM productos WHERE stock <= 5 AND stock > 0");
    $total_bajo = $stock_bajo->fetch_assoc()['total'];
    
    $sin_stock = $conn->query("SELECT COUNT(*) as total FROM productos WHERE stock = 0");
    $total_sin = $sin_stock->fetch_assoc()['total'];
    
    if ($total_bajo > 0 || $total_sin > 0):
    ?>
        <div class="alert-stock">
            <?php if ($total_sin > 0): ?>
                <span class="alert-danger">⚠️ <?= $total_sin ?> producto(s) sin stock</span>
            <?php endif; ?>
            
            <?php if ($total_bajo > 0): ?>
                <span class="alert-warning">⚠️ <?= $total_bajo ?> producto(s) con stock bajo (≤5 unidades)</span>
            <?php endif; ?>
        </div>
    <?php endif; ?>

    <!-- TABLA DE PRODUCTOS -->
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
                <?php if ($result->num_rows > 0): ?>
                    <?php while($row = $result->fetch_assoc()): ?>
                    <tr>
                        <td><strong>#<?= htmlspecialchars($row['id']) ?></strong></td>
                        <td>
                            <img src="uploads/<?= htmlspecialchars($row['imagen']) ?>" 
                                 alt="<?= htmlspecialchars($row['nombre']) ?>" 
                                 width="70"
                                 height="70"
                                 style="object-fit: cover;">
                        </td>
                        <td><strong><?= htmlspecialchars($row['nombre']) ?></strong></td>
                        <td>
                            <span style="background: #e9ecef; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 600;">
                                <?= htmlspecialchars($row['categoria']) ?>
                            </span>
                        </td>
                        <td><strong style="color: #27ae60; font-size: 16px;">S/<?= number_format($row['precio'], 2) ?></strong></td>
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
                            <a href="update_product.php?id=<?= $row['id'] ?>" 
                               class="btn-editar"
                               title="Editar producto">
                               ✏️ Editar
                            </a>
                            <a href="papelera.php?id=<?= $row['id'] ?>" 
                               class="btn-papelera"
                               onclick="return confirm('¿Mover este producto a la papelera?')"
                               title="Mover a papelera">
                               🗑️ Papelera
                            </a>
                        </td>
                    </tr>
                    <?php endwhile; ?>
                <?php else: ?>
                    <tr>
                        <td colspan="7" style="text-align: center; padding: 60px; color: #6c757d;">
                            <?php if (!empty($busqueda) || !empty($categoria_filtro)): ?>
                                <div style="font-size: 48px; margin-bottom: 15px;">🔍</div>
                                <h3 style="margin-bottom: 10px;">No se encontraron resultados</h3>
                                <p>Intenta con otros términos de búsqueda o filtros.</p>
                                <a href="listaProductos.php" class="btn-limpiar" style="margin-top: 15px;">Limpiar filtros</a>
                            <?php else: ?>
                                <div style="font-size: 48px; margin-bottom: 15px;">📦</div>
                                <h3 style="margin-bottom: 10px;">No hay productos registrados</h3>
                                <p>Comienza agregando tu primer producto al inventario.</p>
                                <a href="agregarProducto.php" class="btn-filtrar" style="margin-top: 15px;">➕ Agregar Producto</a>
                            <?php endif; ?>
                        </td>
                    </tr>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
    
    <?php if ($result->num_rows > 0): ?>
    <div style="margin-top: 20px; text-align: right; color: #6c757d;">
        <small>💡 Tip: Haz clic en las imágenes para verlas más grandes</small>
    </div>
    <?php endif; ?>
</div>

</body>
</html>