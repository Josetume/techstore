<?php
session_start();
if (!isset($_SESSION['admin_logueado'])) {
    header("Location: login.php");
    exit();
}

include "conexion.php";

// Crear tabla papelera si no existe
$conn->query("CREATE TABLE IF NOT EXISTS papelera (
    id INT PRIMARY KEY,
    nombre VARCHAR(255),
    categoria VARCHAR(100),
    precio DECIMAL(10,2),
    stock INT,
    descripcion TEXT,
    imagen VARCHAR(255),
    fecha_eliminacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)");

// Si se recibe un ID, mover producto a papelera
if (isset($_GET['id']) && is_numeric($_GET['id'])) {
    $id = intval($_GET['id']);
    
    // Obtener producto
    $stmt = $conn->prepare("SELECT * FROM productos WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $producto = $stmt->get_result()->fetch_assoc();
    
    if ($producto) {
        // Insertar en papelera
        $stmt_insert = $conn->prepare("INSERT INTO papelera (id, nombre, categoria, precio, stock, descripcion, imagen) VALUES (?, ?, ?, ?, ?, ?, ?)");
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
            // Eliminar de productos
            $stmt_delete = $conn->prepare("DELETE FROM productos WHERE id = ?");
            $stmt_delete->bind_param("i", $id);
            $stmt_delete->execute();
            
            header("Location: papelera.php?success=Producto movido a la papelera");
            exit();
        } else {
            header("Location: listaProductos.php?error=Error al mover a papelera");
            exit();
        }
    }
}

$result = $conn->query("SELECT * FROM papelera ORDER BY fecha_eliminacion DESC");
$total_papelera = $result->num_rows;
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Papelera - TechStore</title>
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
    <h1>🗑️ Papelera de Reciclaje</h1>
    <p>Los productos eliminados se almacenan aquí temporalmente. Puedes restaurarlos o eliminarlos permanentemente.</p>

    <?php if (isset($_GET['success'])): ?>
        <div class="success-message">✅ <?= htmlspecialchars($_GET['success']) ?></div>
    <?php endif; ?>

    <?php if (isset($_GET['error'])): ?>
        <div class="error-message">❌ <?= htmlspecialchars($_GET['error']) ?></div>
    <?php endif; ?>

    <!-- ESTADÍSTICA Y ACCIONES -->
    <?php if ($total_papelera > 0): ?>
        <div style="background: white; padding: 20px; border-radius: 12px; margin-bottom: 25px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
            <div>
                <h3 style="color: #2c3e50; margin-bottom: 5px;">📊 Elementos en Papelera</h3>
                <p style="color: #6c757d; font-size: 28px; font-weight: 700; margin: 0;">
                    <?= $total_papelera ?> producto(s)
                </p>
            </div>
            <div>
                <a href="vaciar_papelera.php" 
                   class="btn-vaciar-papelera"
                   onclick="return confirm('⚠️ ADVERTENCIA: Esto eliminará PERMANENTEMENTE todos los productos de la papelera y sus imágenes.\n\n¿Estás completamente seguro de continuar?')">
                   🗑️ Vaciar Papelera Completa
                </a>
            </div>
        </div>
    <?php endif; ?>

    <!-- TABLA DE PRODUCTOS EN PAPELERA -->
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
                    <th>Fecha Eliminación</th>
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
                                 style="object-fit: cover; opacity: 0.7;">
                        </td>
                        <td><?= htmlspecialchars($row['nombre']) ?></td>
                        <td>
                            <span style="background: #e9ecef; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 600;">
                                <?= htmlspecialchars($row['categoria']) ?>
                            </span>
                        </td>
                        <td><strong style="color: #6c757d;">S/<?= number_format($row['precio'], 2) ?></strong></td>
                        <td>
                            <span style="background: #f8f9fa; padding: 6px 12px; border-radius: 6px; font-weight: 600; color: #6c757d;">
                                <?= $row['stock'] ?> unidades
                            </span>
                        </td>
                        <td>
                            <?php
                            $fecha = new DateTime($row['fecha_eliminacion']);
                            $ahora = new DateTime();
                            $diferencia = $ahora->diff($fecha);
                            
                            if ($diferencia->d == 0 && $diferencia->h < 24) {
                                if ($diferencia->h == 0) {
                                    $tiempo = "Hace " . $diferencia->i . " min";
                                } else {
                                    $tiempo = "Hace " . $diferencia->h . " hora(s)";
                                }
                            } else {
                                $tiempo = $fecha->format('d/m/Y H:i');
                            }
                            ?>
                            <span style="color: #6c757d; font-size: 13px;">
                                🕒 <?= $tiempo ?>
                            </span>
                        </td>
                        <td class="acciones">
                            <a href="restaurar_producto.php?id=<?= $row['id'] ?>" 
                               class="btn-restaurar"
                               onclick="return confirm('¿Restaurar este producto al inventario?')"
                               title="Restaurar producto">
                               ♻️ Restaurar
                            </a>
                            <a href="eliminar_permanente.php?id=<?= $row['id'] ?>" 
                               class="btn-eliminar"
                               onclick="return confirm('⚠️ ADVERTENCIA: Esta acción eliminará el producto PERMANENTEMENTE y no se podrá recuperar.\n\n¿Estás seguro de continuar?')"
                               title="Eliminar permanentemente">
                               ❌ Eliminar
                            </a>
                        </td>
                    </tr>
                    <?php endwhile; ?>
                <?php else: ?>
                    <tr>
                        <td colspan="8" style="text-align: center; padding: 60px; color: #6c757d;">
                            <div style="font-size: 64px; margin-bottom: 15px; opacity: 0.5;">🗑️</div>
                            <h3 style="margin-bottom: 10px; color: #2c3e50;">La papelera está vacía</h3>
                            <p>No hay productos eliminados. Todos los productos eliminados aparecerán aquí.</p>
                            <a href="listaProductos.php" class="btn-filtrar" style="margin-top: 15px;">← Volver a Productos</a>
                        </td>
                    </tr>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
    
    <?php if ($result->num_rows > 0): ?>
    <div style="margin-top: 20px; padding: 15px; background: #fff3cd; border-radius: 10px; border-left: 4px solid #ffc107;">
        <strong style="color: #856404;">💡 Consejo:</strong>
        <span style="color: #856404;">
            Los productos en la papelera siguen ocupando espacio. Considera vaciar la papelera periódicamente para liberar espacio en el servidor.
        </span>
    </div>
    <?php endif; ?>
</div>

</body>
</html>