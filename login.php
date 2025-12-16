<?php
session_start();

if (isset($_SESSION['admin_logueado'])) {
    header("Location: indexAdmin.php");
    exit();
}

$error = "";

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    include "conexion.php";
    
    $usuario = $_POST['usuario'];
    $password = $_POST['password'];
    
    $stmt = $conn->prepare("SELECT id, nombre, password FROM admins WHERE usuario = ?");
    $stmt->bind_param("s", $usuario);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        $admin = $result->fetch_assoc();
        
        if (password_verify($password, $admin['password'])) {
            $_SESSION['admin_logueado'] = true;
            $_SESSION['admin_id'] = $admin['id'];
            $_SESSION['admin_nombre'] = $admin['nombre'];
            header("Location: indexAdmin.php");
            exit();
        } else {
            $error = "Contraseña incorrecta";
        }
    } else {
        $error = "Usuario no encontrado";
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Admin - TechStore</title>
    <link rel="stylesheet" href="../indexAdmin.css">
</head>
<body class="login-body">

<div class="login-container">
    <div class="sidebar-header logo-only">
        <img src="logo.png" alt="TechStore Logo">
    </div>
    <h2>Iniciar Sesión</h2>
    
    <?php if ($error): ?>
        <div class="error-message"><?= htmlspecialchars($error) ?></div>
    <?php endif; ?>
    
    <form method="POST">
        <label>Usuario:</label>
        <input type="text" name="usuario" required autofocus>
        
        <label>Contraseña:</label>
        <input type="password" name="password" required>
        
        <button type="submit">Ingresar</button>
    </form>
</div>

</body>
</html>