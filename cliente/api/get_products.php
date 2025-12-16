<?php
// public/api/get_products.php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

// Función para buscar conexion.php
function findConexion() {
    $possiblePaths = [
        __DIR__ . '/../../conexion.php',
        __DIR__ . '/../../../conexion.php',
        __DIR__ . '/../../../../conexion.php',
        $_SERVER['DOCUMENT_ROOT'] . '/conexion.php',
        $_SERVER['DOCUMENT_ROOT'] . '/TechStore/conexion.php',
        dirname(dirname(__DIR__)) . '/conexion.php',
    ];
    
    foreach ($possiblePaths as $path) {
        if (file_exists($path)) {
            return $path;
        }
    }
    
    return null;
}

// Intentar incluir conexion.php
$conexionPath = findConexion();

if ($conexionPath === null) {
    echo json_encode([
        'error' => 'No se encontró el archivo conexion.php',
        'debug' => [
            'current_dir' => __DIR__,
            'document_root' => $_SERVER['DOCUMENT_ROOT'] ?? 'N/A',
            'script_path' => $_SERVER['SCRIPT_FILENAME'] ?? 'N/A'
        ]
    ]);
    exit;
}

require_once $conexionPath;

// Verificar que $conn existe
if (!isset($conn)) {
    echo json_encode([
        'error' => 'La variable $conn no está definida en conexion.php',
        'conexion_loaded' => $conexionPath
    ]);
    exit;
}

// Verificar que es una instancia de mysqli
if (!($conn instanceof mysqli)) {
    echo json_encode([
        'error' => 'La variable $conn no es una instancia válida de mysqli'
    ]);
    exit;
}

// Verificar conexión a BD
if ($conn->connect_error) {
    echo json_encode([
        'error' => 'Error de conexión a la base de datos: ' . $conn->connect_error
    ]);
    exit;
}

try {
    // Consultar productos
    $sql = "SELECT id, nombre, categoria, precio, stock, descripcion, imagen, fecha 
            FROM productos 
            ORDER BY id DESC";
    
    $result = $conn->query($sql);
    
    if (!$result) {
        throw new Exception('Error en la consulta SQL: ' . $conn->error);
    }
    
    $productos = [];
    
    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            // Normalizar datos
            $producto = [
                'id' => (int)$row['id'],
                'nombre' => $row['nombre'] ?? '',
                'categoria' => $row['categoria'] ?? 'General',
                'precio' => (float)$row['precio'],
                'stock' => isset($row['stock']) ? (int)$row['stock'] : 0,
                'descripcion' => $row['descripcion'] ?? '',
                'fecha' => $row['fecha'] ?? ''
            ];
            
            // Manejar imagen
            $imagenNombre = $row['imagen'] ?? '';
            
            if (!empty($imagenNombre)) {
                // Intentar diferentes rutas para la imagen
                $imagePathsToCheck = [
                    $_SERVER['DOCUMENT_ROOT'] . '/../uploads/' . $imagenNombre,
                    $_SERVER['DOCUMENT_ROOT'] . '/public/uploads/' . $imagenNombre,
                    $_SERVER['DOCUMENT_ROOT'] . '/TechStore/uploads/' . $imagenNombre,
                    dirname(dirname(__DIR__)) . '/../uploads/' . $imagenNombre,
                ];
                
                $imageFound = false;
                foreach ($imagePathsToCheck as $imgPath) {
                    if (file_exists($imgPath)) {
                        // Extraer la ruta relativa desde DOCUMENT_ROOT
                        $relativePath = str_replace($_SERVER['DOCUMENT_ROOT'], '', $imgPath);
                        $producto['imagen_url'] = $relativePath;
                        $imageFound = true;
                        break;
                    }
                }
                
                // Si no se encuentra, usar ruta por defecto
                if (!$imageFound) {
                    $producto['imagen_url'] = '/../uploads/' . $imagenNombre;
                }
            } else {
                $producto['imagen_url'] = '/public/images/placeholder.png';
            }
            
            $producto['imagen'] = $imagenNombre;
            $productos[] = $producto;
        }
    }
    
    // Devolver productos
    echo json_encode($productos, JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    
} catch (Exception $e) {
    echo json_encode([
        'error' => 'Error al procesar la consulta',
        'message' => $e->getMessage(),
        'trace' => $e->getTraceAsString()
    ]);
}

$conn->close();
exit;