document.addEventListener('DOMContentLoaded', () => {
  const CART_KEY = 'techstore_cart_v1';
  const USER_KEY = 'techstore_user_logged'; // Clave para verificar si está logueado
  let cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  
  const cartBtn = document.getElementById('cartBtn');
  const cartCountEl = document.getElementById('cartCount');
  
  // Crear modal del carrito
  createCartModal();
  
  function createCartModal() {
    const modalHTML = `
      <div id="cartModal" class="cart-modal">
        <div class="cart-modal-overlay"></div>
        <div class="cart-modal-content">
          <div class="cart-header">
            <h2>🛒 Tu Carrito</h2>
            <button class="cart-close-btn" id="closeCartBtn">&times;</button>
          </div>
          
          <div class="cart-body" id="cartBody">
            <!-- Productos se cargan aquí -->
          </div>
          
          <div class="cart-footer">
            <div class="cart-summary">
              <div class="cart-summary-row">
                <span>Subtotal:</span>
                <span id="cartSubtotal">S/ 0.00</span>
              </div>
              <div class="cart-summary-row">
                <span>IGV (18%):</span>
                <span id="cartTax">S/ 0.00</span>
              </div>
              <div class="cart-summary-row cart-total">
                <span>Total:</span>
                <span id="cartTotal">S/ 0.00</span>
              </div>
            </div>
            
            <div class="cart-actions">
              <button class="btn-cart-clear" id="clearCartBtn">
                🗑️ Vaciar Carrito
              </button>
              <button class="btn-cart-checkout" id="checkoutBtn">
                💳 Ir a Pagar
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    attachCartEvents();
  }
  
  function attachCartEvents() {
    const modal = document.getElementById('cartModal');
    const closeBtn = document.getElementById('closeCartBtn');
    const overlay = modal.querySelector('.cart-modal-overlay');
    const clearBtn = document.getElementById('clearCartBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    // Abrir modal
    if (cartBtn) {
      cartBtn.addEventListener('click', openCart);
    }
    
    // Cerrar modal
    closeBtn.addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);
    
    // Vaciar carrito
    clearBtn.addEventListener('click', clearCart);
    
    // Checkout - VALIDAR LOGIN PRIMERO
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        if (typeof Swal !== 'undefined') {
          Swal.fire({
            icon: 'warning',
            title: 'Carrito vacío',
            text: 'Agrega productos antes de proceder al pago'
          });
        } else {
          alert('El carrito está vacío');
        }
        return;
      }
      
      // VERIFICAR SI EL USUARIO ESTÁ LOGUEADO
      const userLogged = localStorage.getItem(USER_KEY);
      
      if (!userLogged) {
        // Usuario NO logueado - Mostrar mensaje y redirigir a login
        if (typeof Swal !== 'undefined') {
          Swal.fire({
            icon: 'warning',
            title: 'Debes iniciar sesión',
            text: 'Para realizar una compra necesitas iniciar sesión o registrarte',
            showCancelButton: true,
            confirmButtonColor: '#0b72ff',
            cancelButtonColor: '#6b7280',
            confirmButtonText: '👤 Iniciar Sesión',
            cancelButtonText: 'Cancelar'
          }).then((result) => {
            if (result.isConfirmed) {
              // Cerrar el carrito
              closeCart();
              // Hacer clic en el botón de login
              const loginBtn = document.getElementById('loginBtn');
              if (loginBtn) {
                loginBtn.click();
              }
            }
          });
        } else {
          const confirmar = confirm('Debes iniciar sesión para realizar una compra.\n\n¿Quieres ir a iniciar sesión ahora?');
          if (confirmar) {
            closeCart();
            const loginBtn = document.getElementById('loginBtn');
            if (loginBtn) {
              loginBtn.click();
            }
          }
        }
        return;
      }
      
      // Usuario SÍ está logueado - Continuar al pago
      closeCart();
      
      if (typeof window.openPaymentModal === 'function') {
        setTimeout(() => window.openPaymentModal(), 300);
      } else {
        console.error('El sistema de pagos no está cargado');
        if (typeof Swal !== 'undefined') {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'El sistema de pagos no está disponible. Por favor recarga la página.'
          });
        }
      }
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeCart();
      }
    });
  }
  
  function openCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCart();
  }
  
  function closeCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  function renderCart() {
    const cartBody = document.getElementById('cartBody');
    
    if (cart.length === 0) {
      cartBody.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🛒</div>
          <h3>Tu carrito está vacío</h3>
          <p>Agrega productos para comenzar tu compra</p>
          <button class="btn-continue-shopping" onclick="document.getElementById('cartModal').classList.remove('active'); document.body.style.overflow = '';">
            Seguir Comprando
          </button>
        </div>
      `;
      updateCartSummary();
      return;
    }
    
    const groupedCart = cart.reduce((acc, item) => {
      const existing = acc.find(i => i.id === item.id);
      if (existing) {
        existing.cantidad += 1;
      } else {
        acc.push({ ...item, cantidad: 1 });
      }
      return acc;
    }, []);
    
    cartBody.innerHTML = groupedCart.map((item, index) => `
      <div class="cart-item" data-index="${index}" data-id="${item.id}">
        <div class="cart-item-image">
          <img src="${item.imagen_url || '/uploads/' + (item.imagen || '')}" 
               alt="${escapeHtml(item.nombre)}"
               onerror="this.src='/public/images/placeholder.png'">
        </div>
        
        <div class="cart-item-details">
          <h4>${escapeHtml(item.nombre)}</h4>
          <p class="cart-item-price">S/ ${parseFloat(item.precio).toFixed(2)}</p>
        </div>
        
        <div class="cart-item-quantity">
          <button class="qty-btn qty-minus" data-id="${item.id}">-</button>
          <input type="number" 
                 class="qty-input" 
                 value="${item.cantidad}" 
                 min="1" 
                 max="99"
                 data-id="${item.id}"
                 readonly>
          <button class="qty-btn qty-plus" data-id="${item.id}">+</button>
        </div>
        
        <div class="cart-item-total">
          <strong>S/ ${(parseFloat(item.precio) * item.cantidad).toFixed(2)}</strong>
        </div>
        
        <button class="cart-item-remove" data-id="${item.id}" title="Eliminar">
          🗑️
        </button>
      </div>
    `).join('');
    
    attachItemEvents();
    updateCartSummary();
  }
  
  function attachItemEvents() {
    document.querySelectorAll('.qty-plus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        updateQuantity(id, 1);
      });
    });
    
    document.querySelectorAll('.qty-minus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        updateQuantity(id, -1);
      });
    });
    
    // Botones de eliminar
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        removeFromCart(id);
      });
    });
  }
  
  function updateQuantity(productId, change) {
    const product = cart.find(item => String(item.id) === String(productId));
    
    if (!product) return;
    
    if (change > 0) {
      cart.push({ ...product });
    } else {
      const index = cart.findIndex(item => String(item.id) === String(productId));
      if (index !== -1) {
        cart.splice(index, 1);
      }
    }
    
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
    renderCart();
    animateCartUpdate();
  }
  
  function removeFromCart(productId) {
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        title: '¿Eliminar producto?',
        text: '¿Estás seguro de quitar este producto del carrito?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
      }).then((result) => {
        if (result.isConfirmed) {
          cart = cart.filter(item => String(item.id) !== String(productId));
          localStorage.setItem(CART_KEY, JSON.stringify(cart));
          updateCartBadge();
          renderCart();
          
          Swal.fire({
            position: 'top-end',
            icon: 'success',
            title: 'Producto eliminado',
            showConfirmButton: false,
            timer: 1500,
            toast: true
          });
        }
      });
    } else {
      if (confirm('¿Eliminar este producto del carrito?')) {
        cart = cart.filter(item => String(item.id) !== String(productId));
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartBadge();
        renderCart();
      }
    }
  }
  
  function clearCart() {
    if (cart.length === 0) return;
    
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        title: '¿Vaciar carrito?',
        text: 'Se eliminarán todos los productos del carrito',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Sí, vaciar',
        cancelButtonText: 'Cancelar'
      }).then((result) => {
        if (result.isConfirmed) {
          cart = [];
          localStorage.setItem(CART_KEY, JSON.stringify(cart));
          updateCartBadge();
          renderCart();
          
          Swal.fire({
            position: 'top-end',
            icon: 'success',
            title: 'Carrito vaciado',
            showConfirmButton: false,
            timer: 1500,
            toast: true
          });
        }
      });
    } else {
      if (confirm('¿Vaciar todo el carrito?')) {
        cart = [];
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartBadge();
        renderCart();
      }
    }
  }
  
  function updateCartSummary() {
    const groupedCart = cart.reduce((acc, item) => {
      const existing = acc.find(i => i.id === item.id);
      if (existing) {
        existing.cantidad += 1;
      } else {
        acc.push({ ...item, cantidad: 1 });
      }
      return acc;
    }, []);
    
    const subtotal = groupedCart.reduce((sum, item) => {
      return sum + (parseFloat(item.precio) * item.cantidad);
    }, 0);
    
    const tax = subtotal * 0.18;
    const total = subtotal + tax;
    
    document.getElementById('cartSubtotal').textContent = `S/ ${subtotal.toFixed(2)}`;
    document.getElementById('cartTax').textContent = `S/ ${tax.toFixed(2)}`;
    document.getElementById('cartTotal').textContent = `S/ ${total.toFixed(2)}`;
  }
  
  function updateCartBadge() {
    if (cartCountEl) {
      cartCountEl.textContent = cart.length;
      cartCountEl.style.display = cart.length > 0 ? 'flex' : 'none';
    }
  }
  
  function animateCartUpdate() {
    const cartBody = document.getElementById('cartBody');
    cartBody.style.opacity = '0.7';
    setTimeout(() => {
      cartBody.style.opacity = '1';
    }, 150);
  }
  
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
  
  document.addEventListener('click', (e) => {
    if (e.target && e.target.matches('.add-to-cart')) {
      const productCard = e.target.closest('.product-card');
      if (!productCard) return;
      
      const id = e.target.dataset.id;
      const nombre = productCard.querySelector('h3')?.textContent || 'Producto';
      const precioEl = productCard.querySelector('.product-price');
      const precio = precioEl ? parseFloat(precioEl.textContent.replace('S/', '').trim()) : 0;
      const imgEl = productCard.querySelector('.product-img');
      const imagen_url = imgEl ? imgEl.src : '';
      
      cart.push({
        id: id,
        nombre: nombre,
        precio: precio,
        imagen_url: imagen_url,
        cantidad: 1
      });
      
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      updateCartBadge();
      
      e.target.style.transform = 'scale(0.95)';
      setTimeout(() => {
        e.target.style.transform = 'scale(1)';
      }, 100);
      
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: '¡Agregado al carrito!',
          text: nombre,
          showConfirmButton: false,
          timer: 1500,
          toast: true
        });
      }
    }
  });
  
updateCartBadge();
});