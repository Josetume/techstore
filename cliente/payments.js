// public/cliente/payments.js - Sistema de Pasarela de Pagos
document.addEventListener('DOMContentLoaded', () => {
  const CART_KEY = 'techstore_cart_v1';
  
  // Crear modal de métodos de pago
  createPaymentModal();
  
  function createPaymentModal() {
    const modalHTML = `
      <div id="paymentModal" class="payment-modal">
        <div class="payment-modal-overlay"></div>
        <div class="payment-modal-content">
          <div class="payment-header">
            <h2>💳 Método de Pago</h2>
            <button class="payment-close-btn" id="closePaymentBtn">&times;</button>
          </div>
          
          <div class="payment-body">
            <!-- Resumen del pedido -->
            <div class="order-summary">
              <h3>Resumen de tu pedido</h3>
              <div id="orderSummaryItems"></div>
              <div class="summary-totals">
                <div class="summary-row">
                  <span>Subtotal:</span>
                  <span id="paymentSubtotal">S/ 0.00</span>
                </div>
                <div class="summary-row">
                  <span>IGV (18%):</span>
                  <span id="paymentTax">S/ 0.00</span>
                </div>
                <div class="summary-row summary-total">
                  <span>Total a pagar:</span>
                  <span id="paymentTotal">S/ 0.00</span>
                </div>
              </div>
            </div>
            
            <!-- Métodos de pago -->
            <div class="payment-methods">
              <h3>Selecciona tu método de pago</h3>
              
              <div class="payment-option" data-method="mercadopago">
                <div class="payment-option-radio">
                  <input type="radio" name="paymentMethod" id="mercadopago" value="mercadopago">
                  <label for="mercadopago">
                    <div class="payment-icon">
                      <img src="https://http2.mlstatic.com/storage/logos-api-admin/a5f047d0-9be0-11ec-aad4-c3381f368aaf-xl@2x.png" alt="Mercado Pago">
                    </div>
                    <div class="payment-info">
                      <strong>Mercado Pago</strong>
                      <p>Tarjetas de crédito/débito, transferencia bancaria</p>
                    </div>
                  </label>
                </div>
              </div>
              
              <div class="payment-option" data-method="niubiz">
                <div class="payment-option-radio">
                  <input type="radio" name="paymentMethod" id="niubiz" value="niubiz">
                  <label for="niubiz">
                    <div class="payment-icon">
                      <img src="https://www.niubiz.com.pe/wp-content/uploads/2022/07/logo-niubiz.svg" alt="Niubiz">
                    </div>
                    <div class="payment-info">
                      <strong>Niubiz (Visa)</strong>
                      <p>Tarjetas Visa, Mastercard</p>
                    </div>
                  </label>
                </div>
              </div>
              
              <div class="payment-option" data-method="yape">
                <div class="payment-option-radio">
                  <input type="radio" name="paymentMethod" id="yape" value="yape">
                  <label for="yape">
                    <div class="payment-icon">
                      <img src="https://seeklogo.com/images/Y/yape-logo-62134C0175-seeklogo.com.png" alt="Yape">
                    </div>
                    <div class="payment-info">
                      <strong>Yape / Plin</strong>
                      <p>Pago instantáneo con código QR</p>
                    </div>
                  </label>
                </div>
              </div>
              
              <div class="payment-option" data-method="transfer">
                <div class="payment-option-radio">
                  <input type="radio" name="paymentMethod" id="transfer" value="transfer">
                  <label for="transfer">
                    <div class="payment-icon">🏦</div>
                    <div class="payment-info">
                      <strong>Transferencia Bancaria</strong>
                      <p>BCP, Interbank, BBVA, Scotiabank</p>
                    </div>
                  </label>
                </div>
              </div>
              
              <div class="payment-option" data-method="cash">
                <div class="payment-option-radio">
                  <input type="radio" name="paymentMethod" id="cash" value="cash">
                  <label for="cash">
                    <div class="payment-icon">💵</div>
                    <div class="payment-info">
                      <strong>Pago en Efectivo</strong>
                      <p>Paga al recibir tu pedido</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
            
            <!-- Información de envío -->
            <div class="shipping-info">
              <h3>Información de Envío</h3>
              <div class="form-group">
                <label for="customerName">Nombre completo *</label>
                <input type="text" id="customerName" class="form-input" required>
              </div>
              <div class="form-group">
                <label for="customerEmail">Email *</label>
                <input type="email" id="customerEmail" class="form-input" required>
              </div>
              <div class="form-group">
                <label for="customerPhone">Teléfono *</label>
                <input type="tel" id="customerPhone" class="form-input" required>
              </div>
              <div class="form-group">
                <label for="customerAddress">Dirección de envío *</label>
                <textarea id="customerAddress" class="form-input" rows="2" required></textarea>
              </div>
              <div class="form-group">
                <label for="customerDistrict">Distrito *</label>
                <input type="text" id="customerDistrict" class="form-input" required>
              </div>
              <div class="form-group">
                <label for="customerNotes">Notas adicionales (opcional)</label>
                <textarea id="customerNotes" class="form-input" rows="2"></textarea>
              </div>
            </div>
          </div>
          
          <div class="payment-footer">
            <button class="btn-payment-cancel" id="cancelPaymentBtn">
              Cancelar
            </button>
            <button class="btn-payment-confirm" id="confirmPaymentBtn">
              Proceder al Pago
            </button>
          </div>
        </div>
      </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    attachPaymentEvents();
  }
  
  function attachPaymentEvents() {
    const modal = document.getElementById('paymentModal');
    const closeBtn = document.getElementById('closePaymentBtn');
    const overlay = modal.querySelector('.payment-modal-overlay');
    const cancelBtn = document.getElementById('cancelPaymentBtn');
    const confirmBtn = document.getElementById('confirmPaymentBtn');
    
    // Cerrar modal
    closeBtn.addEventListener('click', closePaymentModal);
    overlay.addEventListener('click', closePaymentModal);
    cancelBtn.addEventListener('click', closePaymentModal);
    
    // Confirmar pago
    confirmBtn.addEventListener('click', processPayment);
    
    // Cerrar con ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closePaymentModal();
      }
    });
    
    // Selección de método de pago
    document.querySelectorAll('.payment-option').forEach(option => {
      option.addEventListener('click', () => {
        const radio = option.querySelector('input[type="radio"]');
        radio.checked = true;
        
        document.querySelectorAll('.payment-option').forEach(opt => {
          opt.classList.remove('selected');
        });
        option.classList.add('selected');
      });
    });
  }
  
  function openPaymentModal() {
    const cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    
    if (cart.length === 0) {
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          icon: 'warning',
          title: 'Carrito vacío',
          text: 'Agrega productos antes de proceder al pago'
        });
      }
      return;
    }
    
    const modal = document.getElementById('paymentModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    renderOrderSummary();
  }
  
  function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  function renderOrderSummary() {
    const cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    
    // Agrupar productos
    const groupedCart = cart.reduce((acc, item) => {
      const existing = acc.find(i => i.id === item.id);
      if (existing) {
        existing.cantidad += 1;
      } else {
        acc.push({ ...item, cantidad: 1 });
      }
      return acc;
    }, []);
    
    const summaryItems = document.getElementById('orderSummaryItems');
    summaryItems.innerHTML = groupedCart.map(item => `
      <div class="summary-item">
        <span>${item.nombre} x${item.cantidad}</span>
        <span>S/ ${(parseFloat(item.precio) * item.cantidad).toFixed(2)}</span>
      </div>
    `).join('');
    
    // Calcular totales
    const subtotal = groupedCart.reduce((sum, item) => {
      return sum + (parseFloat(item.precio) * item.cantidad);
    }, 0);
    
    const tax = subtotal * 0.18;
    const total = subtotal + tax;
    
    document.getElementById('paymentSubtotal').textContent = `S/ ${subtotal.toFixed(2)}`;
    document.getElementById('paymentTax').textContent = `S/ ${tax.toFixed(2)}`;
    document.getElementById('paymentTotal').textContent = `S/ ${total.toFixed(2)}`;
  }
  
  function validateForm() {
    const name = document.getElementById('customerName').value.trim();
    const email = document.getElementById('customerEmail').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const address = document.getElementById('customerAddress').value.trim();
    const district = document.getElementById('customerDistrict').value.trim();
    
    if (!name || !email || !phone || !address || !district) {
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          icon: 'error',
          title: 'Campos incompletos',
          text: 'Por favor completa todos los campos obligatorios'
        });
      } else {
        alert('Por favor completa todos los campos obligatorios');
      }
      return false;
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          icon: 'error',
          title: 'Email inválido',
          text: 'Por favor ingresa un email válido'
        });
      } else {
        alert('Por favor ingresa un email válido');
      }
      return false;
    }
    
    return true;
  }
  
  function processPayment() {
    if (!validateForm()) return;
    
    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked');
    
    if (!selectedMethod) {
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          icon: 'warning',
          title: 'Selecciona un método de pago',
          text: 'Por favor elige cómo deseas pagar'
        });
      } else {
        alert('Por favor selecciona un método de pago');
      }
      return;
    }
    
    const cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    const customerData = {
      name: document.getElementById('customerName').value,
      email: document.getElementById('customerEmail').value,
      phone: document.getElementById('customerPhone').value,
      address: document.getElementById('customerAddress').value,
      district: document.getElementById('customerDistrict').value,
      notes: document.getElementById('customerNotes').value
    };
    
    const method = selectedMethod.value;
    
    // Procesar según el método seleccionado
    switch(method) {
      case 'mercadopago':
        processMercadoPago(cart, customerData);
        break;
      case 'niubiz':
        processNiubiz(cart, customerData);
        break;
      case 'yape':
        processYape(cart, customerData);
        break;
      case 'transfer':
        processTransfer(cart, customerData);
        break;
      case 'cash':
        processCash(cart, customerData);
        break;
    }
  }
  
  function processMercadoPago(cart, customerData) {
    // Calcular total
    const total = calculateTotal(cart);
    
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        title: 'Redirigiendo a Mercado Pago',
        html: `
          <p>Serás redirigido a la plataforma de pago seguro de Mercado Pago</p>
          <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin-top: 20px;">
            <strong>Total a pagar:</strong><br>
            <span style="font-size: 24px; color: #0b72ff; font-weight: 700;">S/ ${total.toFixed(2)}</span>
          </div>
          <p style="margin-top: 15px; font-size: 14px; color: #718096;">
            <strong>Nota:</strong> Esta es una demostración. En producción, aquí se integraría con la API de Mercado Pago.
          </p>
        `,
        icon: 'info',
        showCancelButton: true,
        confirmButtonColor: '#009EE3',
        confirmButtonText: '💳 Ir a Mercado Pago',
        cancelButtonText: 'Cancelar'
      }).then((result) => {
        if (result.isConfirmed) {
          // Aquí iría la integración real con Mercado Pago
          sendOrderConfirmation(cart, customerData, 'Mercado Pago', total);
        }
      });
    }
  }
  
  function processNiubiz(cart, customerData) {
    const total = calculateTotal(cart);
    
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        title: 'Redirigiendo a Niubiz',
        html: `
          <p>Serás redirigido a la plataforma de pago seguro de Niubiz (Visa)</p>
          <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin-top: 20px;">
            <strong>Total a pagar:</strong><br>
            <span style="font-size: 24px; color: #0b72ff; font-weight: 700;">S/ ${total.toFixed(2)}</span>
          </div>
          <p style="margin-top: 15px; font-size: 14px; color: #718096;">
            <strong>Nota:</strong> Esta es una demostración. En producción, aquí se integraría con la API de Niubiz.
          </p>
        `,
        icon: 'info',
        showCancelButton: true,
        confirmButtonColor: '#1434CB',
        confirmButtonText: '💳 Ir a Niubiz',
        cancelButtonText: 'Cancelar'
      }).then((result) => {
        if (result.isConfirmed) {
          sendOrderConfirmation(cart, customerData, 'Niubiz', total);
        }
      });
    }
  }
  
  function processYape(cart, customerData) {
    const total = calculateTotal(cart);
    
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        title: 'Pago con Yape / Plin',
        html: `
          <div style="text-align: center;">
            <p>Escanea el código QR para pagar</p>
            <div style="background: #fff; padding: 20px; border-radius: 12px; margin: 20px auto; max-width: 250px;">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=yape://pay?amount=${total.toFixed(2)}&message=TechStore" 
                   style="width: 100%; height: auto;">
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 12px;">
              <strong>Total a pagar:</strong><br>
              <span style="font-size: 24px; color: #722282; font-weight: 700;">S/ ${total.toFixed(2)}</span>
            </div>
            <p style="margin-top: 15px; font-size: 14px; color: #718096;">
              Número Yape: <strong>979 901 839</strong><br>
              A nombre de: <strong>TechStore</strong>
            </p>
          </div>
        `,
        icon: 'info',
        confirmButtonColor: '#722282',
        confirmButtonText: 'Ya realicé el pago',
        showCancelButton: true,
        cancelButtonText: 'Cancelar'
      }).then((result) => {
        if (result.isConfirmed) {
          sendOrderConfirmation(cart, customerData, 'Yape/Plin', total);
        }
      });
    }
  }
  
  function processTransfer(cart, customerData) {
    const total = calculateTotal(cart);
    
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        title: 'Transferencia Bancaria',
        html: `
          <div style="text-align: left; background: #f8fafc; padding: 20px; border-radius: 12px;">
            <h4 style="margin-top: 0;">Datos para transferencia:</h4>
            <p><strong>Banco:</strong> BCP<br>
            <strong>Cuenta Corriente:</strong> 194-1234567-0-89<br>
            <strong>CCI:</strong> 002-194-001234567089-12<br>
            <strong>Titular:</strong> TechStore SAC<br>
            <strong>RUC:</strong> 20123456789</p>
            
            <div style="background: #fff; padding: 15px; border-radius: 8px; margin-top: 15px;">
              <strong>Monto a transferir:</strong><br>
              <span style="font-size: 24px; color: #0b72ff; font-weight: 700;">S/ ${total.toFixed(2)}</span>
            </div>
            
            <p style="margin-top: 15px; font-size: 13px; color: #718096;">
              Envía tu comprobante de pago al WhatsApp <strong>979 901 839</strong>
            </p>
          </div>
        `,
        icon: 'info',
        confirmButtonColor: '#0b72ff',
        confirmButtonText: 'Entendido',
        showCancelButton: true,
        cancelButtonText: 'Cancelar'
      }).then((result) => {
        if (result.isConfirmed) {
          sendOrderConfirmation(cart, customerData, 'Transferencia Bancaria', total);
        }
      });
    }
  }
  
  function processCash(cart, customerData) {
    const total = calculateTotal(cart);
    
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        title: 'Pago en Efectivo',
        html: `
          <p>Pagarás al recibir tu pedido</p>
          <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin-top: 20px;">
            <strong>Total a pagar:</strong><br>
            <span style="font-size: 24px; color: #0b72ff; font-weight: 700;">S/ ${total.toFixed(2)}</span>
          </div>
          <p style="margin-top: 15px; font-size: 14px; color: #718096;">
            Por favor ten el monto exacto al momento de la entrega
          </p>
        `,
        icon: 'info',
        confirmButtonColor: '#10b981',
        confirmButtonText: 'Confirmar Pedido',
        showCancelButton: true,
        cancelButtonText: 'Cancelar'
      }).then((result) => {
        if (result.isConfirmed) {
          sendOrderConfirmation(cart, customerData, 'Efectivo', total);
        }
      });
    }
  }
  
  function calculateTotal(cart) {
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
    
    return subtotal * 1.18; // Con IGV
  }
  
  function sendOrderConfirmation(cart, customerData, paymentMethod, total) {
    // Agrupar productos
    const groupedCart = cart.reduce((acc, item) => {
      const existing = acc.find(i => i.id === item.id);
      if (existing) {
        existing.cantidad += 1;
      } else {
        acc.push({ ...item, cantidad: 1 });
      }
      return acc;
    }, []);
    
    // Crear mensaje para WhatsApp
    let message = '🛒 *NUEVO PEDIDO - TechStore*\n\n';
    message += '*Datos del Cliente:*\n';
    message += `Nombre: ${customerData.name}\n`;
    message += `Email: ${customerData.email}\n`;
    message += `Teléfono: ${customerData.phone}\n`;
    message += `Dirección: ${customerData.address}\n`;
    message += `Distrito: ${customerData.district}\n`;
    if (customerData.notes) {
      message += `Notas: ${customerData.notes}\n`;
    }
    message += '\n*Productos:*\n';
    
    groupedCart.forEach((item, index) => {
      message += `${index + 1}. ${item.nombre}\n`;
      message += `   Cantidad: ${item.cantidad}\n`;
      message += `   Precio: S/ ${parseFloat(item.precio).toFixed(2)}\n`;
      message += `   Subtotal: S/ ${(parseFloat(item.precio) * item.cantidad).toFixed(2)}\n\n`;
    });
    
    message += `*Método de Pago:* ${paymentMethod}\n`;
    message += `*Total:* S/ ${total.toFixed(2)}\n`;
    
    const whatsappNumber = '51979901839';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Cerrar modales
    closePaymentModal();
    const cartModal = document.getElementById('cartModal');
    if (cartModal) cartModal.classList.remove('active');
    document.body.style.overflow = '';
    
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        icon: 'success',
        title: '¡Pedido Confirmado!',
        html: `
          <p>Tu pedido ha sido registrado exitosamente</p>
          <p style="margin-top: 15px;">Serás contactado por WhatsApp para coordinar la entrega</p>
        `,
        confirmButtonText: 'Abrir WhatsApp',
        showCancelButton: true,
        cancelButtonText: 'Cerrar'
      }).then((result) => {
        if (result.isConfirmed) {
          window.open(whatsappUrl, '_blank');
        }
        
        // Vaciar carrito
        localStorage.setItem(CART_KEY, JSON.stringify([]));
        const cartCountEl = document.getElementById('cartCount');
        if (cartCountEl) {
          cartCountEl.textContent = '0';
          cartCountEl.style.display = 'none';
        }
      });
    }
  }
  
  // Exponer función globalmente para que cart.js pueda usarla
  window.openPaymentModal = openPaymentModal;
});