    // auth.js - Sistema de autenticación con modal flotante
    document.addEventListener('DOMContentLoaded', () => {
    const USER_KEY = 'techstore_user_logged';
    
    // Crear modal de autenticación
    createAuthModal();
    
    // Verificar si hay usuario logueado al cargar
    checkUserSession();
    
    function createAuthModal() {
        const modalHTML = `
        <div id="authModal" class="auth-modal">
            <div class="auth-modal-overlay"></div>
            <div class="auth-modal-content">
            <button class="auth-close-btn" id="closeAuthBtn">&times;</button>
            
            <div class="auth-container">
                <!-- Pestañas de Login/Registro -->
                <div class="auth-tabs">
                <button class="auth-tab active" data-tab="login">Iniciar Sesión</button>
                <button class="auth-tab" data-tab="register">Registrarse</button>
                </div>
                
                <!-- Formulario de Login -->
                <div class="auth-form-container" id="loginForm">
                <div class="auth-header">
                    <div class="sidebar-header logo-only">
                        <img src="logo.png" alt="TechStore Logo">
                    </div>
                    <h2>Bienvenido de vuelta</h2>
                    <p>Ingresa tus credenciales para continuar</p>
                </div>
                
                <form id="loginFormElement" class="auth-form">
                    <div class="form-group">
                    <label for="loginEmail">
                        <span class="label-icon">📧</span>
                        Correo Electrónico
                    </label>
                    <input 
                        type="email" 
                        id="loginEmail" 
                        class="form-input" 
                        placeholder="tu@email.com"
                        required
                    >
                    </div>
                    
                    <div class="form-group">
                    <label for="loginPassword">
                        <span class="label-icon">🔒</span>
                        Contraseña
                    </label>
                    <div class="password-input-wrapper">
                        <input 
                        type="password" 
                        id="loginPassword" 
                        class="form-input" 
                        placeholder="••••••••"
                        required
                        >
                        <button type="button" class="toggle-password" data-target="loginPassword">
                        👁️
                        </button>
                    </div>
                    </div>
                    
                    <div class="form-options">
                    <label class="checkbox-label">
                        <input type="checkbox" id="rememberMe">
                        <span>Recordarme</span>
                    </label>
                    <a href="#" class="forgot-password">¿Olvidaste tu contraseña?</a>
                    </div>
                    
                    <button type="submit" class="btn-auth btn-primary">
                    Iniciar Sesión
                    </button>
                </form>
                
                <div class="auth-divider">
                    <span>o continúa con</span>
                </div>
                
                <div class="social-login">
                    <button class="btn-social btn-google">
                    <img src="https://www.google.com/favicon.ico" alt="Google">
                    Google
                    </button>
                    <button class="btn-social btn-facebook">
                    <img src="https://www.facebook.com/favicon.ico" alt="Facebook">
                    Facebook
                    </button>
                </div>
                </div>
                
                <!-- Formulario de Registro -->
                <div class="auth-form-container hidden" id="registerForm">
                <div class="auth-header">
                    <div class="sidebar-header logo-only">
                        <img src="logo.png" alt="TechStore Logo">
                    </div>

                    <h2>Crea tu cuenta</h2>
                    <p>Únete a TechStore y disfruta de beneficios exclusivos</p>
                </div>
                
                <form id="registerFormElement" class="auth-form">
                    <div class="form-group">
                    <label for="registerName">
                        <span class="label-icon">👤</span>
                        Nombre Completo
                    </label>
                    <input 
                        type="text" 
                        id="registerName" 
                        class="form-input" 
                        placeholder="Juan Pérez"
                        required
                    >
                    </div>
                    
                    <div class="form-group">
                    <label for="registerEmail">
                        <span class="label-icon">📧</span>
                        Correo Electrónico
                    </label>
                    <input 
                        type="email" 
                        id="registerEmail" 
                        class="form-input" 
                        placeholder="tu@email.com"
                        required
                    >
                    </div>
                    
                    <div class="form-group">
                    <label for="registerPhone">
                        <span class="label-icon">📱</span>
                        Teléfono
                    </label>
                    <input 
                        type="tel" 
                        id="registerPhone" 
                        class="form-input" 
                        placeholder="+51 999 999 999"
                        required
                    >
                    </div>
                    
                    <div class="form-group">
                    <label for="registerPassword">
                        <span class="label-icon">🔒</span>
                        Contraseña
                    </label>
                    <div class="password-input-wrapper">
                        <input 
                        type="password" 
                        id="registerPassword" 
                        class="form-input" 
                        placeholder="••••••••"
                        required
                        >
                        <button type="button" class="toggle-password" data-target="registerPassword">
                        👁️
                        </button>
                    </div>
                    <small class="input-hint">Mínimo 6 caracteres</small>
                    </div>
                    
                    <div class="form-group">
                    <label for="registerPasswordConfirm">
                        <span class="label-icon">🔒</span>
                        Confirmar Contraseña
                    </label>
                    <div class="password-input-wrapper">
                        <input 
                        type="password" 
                        id="registerPasswordConfirm" 
                        class="form-input" 
                        placeholder="••••••••"
                        required
                        >
                        <button type="button" class="toggle-password" data-target="registerPasswordConfirm">
                        👁️
                        </button>
                    </div>
                    </div>
                    
                    <div class="form-options">
                    <label class="checkbox-label">
                        <input type="checkbox" id="acceptTerms" required>
                        <span>Acepto los <a href="#">términos y condiciones</a></span>
                    </label>
                    </div>
                    
                    <button type="submit" class="btn-auth btn-primary">
                    Crear Cuenta
                    </button>
                </form>
                
                <div class="auth-divider">
                    <span>o regístrate con</span>
                </div>
                
                <div class="social-login">
                    <button class="btn-social btn-google">
                    <img src="https://www.google.com/favicon.ico" alt="Google">
                    Google
                    </button>
                    <button class="btn-social btn-facebook">
                    <img src="https://www.facebook.com/favicon.ico" alt="Facebook">
                    Facebook
                    </button>
                </div>
                </div>
            </div>
            </div>
        </div>
        
        <style>
            .auth-modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
            }
            
        .logo-only {
            display: flex;
            justify-content: center;
            padding: 25px 0;
        }

        .logo-only img {
            width: 160px;
        }

            .auth-modal.active {
            display: flex;
            align-items: center;
            justify-content: center;
            }
            
            .auth-modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(4px);
            }
            
            .auth-modal-content {
            position: relative;
            background: white;
            border-radius: 24px;
            width: 90%;
            max-width: 480px;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: slideUp 0.3s ease;
            padding: 0;
            }
            
            .auth-close-btn {
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.05);
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            font-size: 24px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
            z-index: 10;
            }
            
            .auth-close-btn:hover {
            background: rgba(0, 0, 0, 0.1);
            transform: rotate(90deg);
            }
            
            .auth-container {
            padding: 40px 40px 32px;
            }
            
            .auth-tabs {
            display: flex;
            gap: 8px;
            margin-bottom: 32px;
            background: #f1f5f9;
            padding: 4px;
            border-radius: 12px;
            }
            
            .auth-tab {
            flex: 1;
            padding: 12px 20px;
            border: none;
            background: transparent;
            border-radius: 10px;
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            color: #64748b;
            }
            
            .auth-tab.active {
            background: white;
            color: #0b72ff;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            }
            
            .auth-form-container {
            animation: fadeIn 0.3s ease;
            }
            
            .auth-form-container.hidden {
            display: none;
            }
            
            .auth-header {
            text-align: center;
            margin-bottom: 32px;
            }
            
            .auth-icon {
            width: 64px;
            height: 64px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 32px;
            margin: 0 auto 20px;
            box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3);
            }
            
            .auth-header h2 {
            font-size: 28px;
            color: #1e293b;
            margin: 0 0 8px;
            font-weight: 700;
            }
            
            .auth-header p {
            color: #64748b;
            font-size: 15px;
            margin: 0;
            }
            
            .auth-form {
            margin-bottom: 24px;
            }
            
            .form-group {
            margin-bottom: 20px;
            }
            
            .form-group label {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            font-weight: 600;
            color: #334155;
            margin-bottom: 8px;
            }
            
            .label-icon {
            font-size: 16px;
            }
            
            .form-input {
            width: 100%;
            padding: 14px 16px;
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            font-size: 15px;
            transition: all 0.2s;
            box-sizing: border-box;
            }
            
            .form-input:focus {
            outline: none;
            border-color: #0b72ff;
            box-shadow: 0 0 0 4px rgba(11, 114, 255, 0.1);
            }
            
            .password-input-wrapper {
            position: relative;
            }
            
            .password-input-wrapper .form-input {
            padding-right: 48px;
            }
            
            .toggle-password {
            position: absolute;
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            font-size: 18px;
            cursor: pointer;
            padding: 4px;
            opacity: 0.5;
            transition: opacity 0.2s;
            }
            
            .toggle-password:hover {
            opacity: 1;
            }
            
            .input-hint {
            display: block;
            margin-top: 6px;
            font-size: 13px;
            color: #64748b;
            }
            
            .form-options {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
            font-size: 14px;
            }
            
            .checkbox-label {
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
            color: #475569;
            }
            
            .checkbox-label input {
            cursor: pointer;
            }
            
            .forgot-password {
            color: #0b72ff;
            text-decoration: none;
            font-weight: 600;
            }
            
            .forgot-password:hover {
            text-decoration: underline;
            }
            
            .btn-auth {
            width: 100%;
            padding: 16px;
            border: none;
            border-radius: 12px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            }
            
            .btn-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
            }
            
            .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
            }
            
            .btn-primary:active {
            transform: translateY(0);
            }
            
            .auth-divider {
            position: relative;
            text-align: center;
            margin: 24px 0;
            }
            
            .auth-divider::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 0;
            right: 0;
            height: 1px;
            background: #e2e8f0;
            }
            
            .auth-divider span {
            position: relative;
            background: white;
            padding: 0 16px;
            color: #64748b;
            font-size: 13px;
            font-weight: 500;
            }
            
            .social-login {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            }
            
            .btn-social {
            padding: 12px;
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            background: white;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            font-size: 14px;
            font-weight: 600;
            color: #334155;
            transition: all 0.2s;
            }
            
            .btn-social img {
            width: 20px;
            height: 20px;
            }
            
            .btn-social:hover {
            border-color: #cbd5e1;
            background: #f8fafc;
            transform: translateY(-2px);
            }
            
            @keyframes fadeIn {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
            }
            
            @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(40px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
            }
            
            @media (max-width: 640px) {
            .auth-container {
                padding: 32px 24px;
            }
            
            .social-login {
                grid-template-columns: 1fr;
            }
            }
        </style>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        attachAuthEvents();
    }
    
    function attachAuthEvents() {
        const modal = document.getElementById('authModal');
        const closeBtn = document.getElementById('closeAuthBtn');
        const overlay = modal.querySelector('.auth-modal-overlay');
        const tabs = document.querySelectorAll('.auth-tab');
        const loginBtn = document.getElementById('loginBtn');
        
        // Abrir modal desde el botón del header
        if (loginBtn) {
        loginBtn.addEventListener('click', () => openAuthModal('login'));
        }
        
        // Cerrar modal
        closeBtn.addEventListener('click', closeAuthModal);
        overlay.addEventListener('click', closeAuthModal);
        
        // Cambiar entre pestañas
        tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            switchTab(tabName);
        });
        });
        
        // Toggle password visibility
        document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const input = document.getElementById(targetId);
            if (input.type === 'password') {
            input.type = 'text';
            btn.textContent = '🙈';
            } else {
            input.type = 'password';
            btn.textContent = '👁️';
            }
        });
        });
        
        // Formulario de login
        document.getElementById('loginFormElement').addEventListener('submit', handleLogin);
        
        // Formulario de registro
        document.getElementById('registerFormElement').addEventListener('submit', handleRegister);
        
        // Cerrar con ESC
        document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeAuthModal();
        }
        });
    }
    
    function openAuthModal(tab = 'login') {
        const modal = document.getElementById('authModal');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        switchTab(tab);
    }
    
    function closeAuthModal() {
        const modal = document.getElementById('authModal');
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Limpiar formularios
        document.getElementById('loginFormElement').reset();
        document.getElementById('registerFormElement').reset();
    }
    
    function switchTab(tabName) {
        // Actualizar pestañas
        document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === tabName);
        });
        
        // Mostrar formulario correspondiente
        document.getElementById('loginForm').classList.toggle('hidden', tabName !== 'login');
        document.getElementById('registerForm').classList.toggle('hidden', tabName !== 'register');
    }
    
    function handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const remember = document.getElementById('rememberMe').checked;
        
        // Validación básica
        if (!email || !password) {
        showAlert('error', 'Por favor completa todos los campos');
        return;
        }
        
        // Aquí irían las validaciones con tu backend
        // Por ahora, simularemos un login exitoso
        
        // Simular delay de API
        const submitBtn = e.target.querySelector('.btn-primary');
        submitBtn.textContent = 'Iniciando sesión...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
        // Guardar usuario en localStorage
        const userData = {
            email: email,
            nombre: email.split('@')[0],
            loggedAt: new Date().toISOString()
        };
        
        localStorage.setItem(USER_KEY, JSON.stringify(userData));
        
        // Mostrar éxito
        showAlert('success', '¡Bienvenido de vuelta!', email.split('@')[0]);
        
        // Cerrar modal
        setTimeout(() => {
            closeAuthModal();
            updateUserInterface(userData);
            submitBtn.textContent = 'Iniciar Sesión';
            submitBtn.disabled = false;
        }, 1500);
        }, 1000);
    }

    function handleRegister(e) {
        e.preventDefault();
        
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const phone = document.getElementById('registerPhone').value;
        const password = document.getElementById('registerPassword').value;
        const passwordConfirm = document.getElementById('registerPasswordConfirm').value;
        const acceptTerms = document.getElementById('acceptTerms').checked;
        
        // Validaciones
        if (!name || !email || !phone || !password || !passwordConfirm) {
        showAlert('error', 'Por favor completa todos los campos');
        return;
        }
        
        if (password.length < 6) {
        showAlert('error', 'La contraseña debe tener al menos 6 caracteres');
        return;
        }
        
        if (password !== passwordConfirm) {
        showAlert('error', 'Las contraseñas no coinciden');
        return;
        }
        
        if (!acceptTerms) {
        showAlert('error', 'Debes aceptar los términos y condiciones');
        return;
        }
        
        // Aquí iría el registro en tu backend
        const submitBtn = e.target.querySelector('.btn-primary');
        submitBtn.textContent = 'Creando cuenta...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
        // Guardar usuario
        const userData = {
            nombre: name,
            email: email,
            phone: phone,
            loggedAt: new Date().toISOString()
        };
        
        localStorage.setItem(USER_KEY, JSON.stringify(userData));
        
        showAlert('success', '¡Cuenta creada exitosamente!', name);
        
        setTimeout(() => {
            closeAuthModal();
            updateUserInterface(userData);
            submitBtn.textContent = 'Crear Cuenta';
            submitBtn.disabled = false;
        }, 1500);
        }, 1000);
    }

    function checkUserSession() {
        const userData = localStorage.getItem(USER_KEY);
        if (userData) {
        try {
            const user = JSON.parse(userData);
            updateUserInterface(user);
        } catch (e) {
            console.error('Error parsing user data:', e);
        }
        }
    }
  function updateUserInterface(user) {
    const userSection = document.getElementById('userSection');
    if (!userSection) return;
    const firstName = user.nombre?.split(' ')[0] || user.email.split('@')[0];
        userSection.innerHTML = `
        <div class="user-menu">
            <button class="user-btn logged" id="userMenuBtn">
            <span class="user-avatar">${firstName.charAt(0).toUpperCase()}</span>
            <span class="user-name">${firstName}</span>
            </button>
            <div class="user-dropdown" id="userDropdown">
            <div class="user-info">
                <div class="user-avatar-large">${firstName.charAt(0).toUpperCase()}</div>
                <div>
                <strong>${user.nombre || firstName}</strong>
                <p>${user.email}</p>
                </div>
            </div>
            <hr>
            <a href="#" class="dropdown-item">👤 Mi Perfil</a>
            <a href="#" class="dropdown-item">📦 Mis Pedidos</a>
            <a href="#" class="dropdown-item">⚙️ Configuración</a>
            <hr>
            <button class="dropdown-item logout-btn" id="logoutBtn">🚪 Cerrar Sesión</button>
            </div>
        </div>
      
        <style>
            .user-menu {
            position: relative;
            }
            
            .user-btn.logged {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 16px;
            background: #f1f5f9;
            border: none;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.2s;
            }
            
            .user-btn.logged:hover {
            background: #e2e8f0;
            }
            
            .user-avatar {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 14px;
            }
            
            .user-name {
            font-weight: 600;
            color: #1e293b;
            }
            
            .user-dropdown {
            display: none;
            position: absolute;
            top: calc(100% + 8px);
            right: 0;
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
            min-width: 240px;
            padding: 12px;
            z-index: 1000;
            }
            
            .user-dropdown.show {
            display: block;
            animation: slideDown 0.2s ease;
            }
            
            .user-info {
            display: flex;
            gap: 12px;
            padding: 8px;
            margin-bottom: 8px;
            }
            
            .user-avatar-large {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 20px;
            flex-shrink: 0;
            }
            
            .user-info strong {
            display: block;
            color: #1e293b;
            font-size: 15px;
            }
            
            .user-info p {
            margin: 4px 0 0;
            color: #64748b;
            font-size: 13px;
            }
            
            .user-dropdown hr {
            border: none;
            border-top: 1px solid #e2e8f0;
            margin: 8px 0;
            }
            
            .dropdown-item {
            display: block;
            width: 100%;
            padding: 10px 12px;
            text-align: left;
            border: none;
            background: none;
            border-radius: 8px;
            cursor: pointer;
            color: #475569;
            text-decoration: none;
            font-size: 14px;
            transition: all 0.2s;
            }
            
            .dropdown-item:hover {
            background: #f1f5f9;
            color: #1e293b;
            }
            
            .logout-btn {
            color: #ef4444;
            }
            
            .logout-btn:hover {
            background: #fee2e2;
            }
            
            @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-8px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
            }
        </style>
        `;
    
        // Eventos del menú de usuario
        const userMenuBtn = document.getElementById('userMenuBtn');
        const userDropdown = document.getElementById('userDropdown');
        const logoutBtn = document.getElementById('logoutBtn');
        
        userMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userDropdown.classList.toggle('show');
        });
        
        document.addEventListener('click', () => {
        userDropdown.classList.remove('show');
        });
        
        logoutBtn.addEventListener('click', logout);
    }
  
    function logout() {
        if (typeof Swal !== 'undefined') {
        Swal.fire({
            title: '¿Cerrar sesión?',
            text: '¿Estás seguro de que quieres salir?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Sí, cerrar sesión',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
            localStorage.removeItem(USER_KEY);
            location.reload();
            }
        });
        } else {
        if (confirm('¿Cerrar sesión?')) {
            localStorage.removeItem(USER_KEY);
            location.reload();
        }
        }
    }

    function showAlert(type, title, text = '') {
        if (typeof Swal !== 'undefined') {
        Swal.fire({
            icon: type,
            title: title,
            text: text,
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000
        });
        } else {
        alert(title + (text ? '\n' + text : ''));
        }
    }
    window.openAuthModal = openAuthModal;
});