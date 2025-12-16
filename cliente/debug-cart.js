// debug-cart.js - Script de diagnóstico temporal
// Agrega este script DESPUÉS de cart.js en tu index.php

console.log('=== DIAGNÓSTICO DEL CARRITO ===');

// Verificar elementos HTML
setTimeout(() => {
  console.log('\n1. Verificando elementos HTML:');
  
  const cartBtn = document.getElementById('cartBtn');
  const cartCount = document.getElementById('cartCount');
  const cartModal = document.getElementById('cartModal');
  
  console.log('- Botón carrito (#cartBtn):', cartBtn ? '✅ Encontrado' : '❌ NO ENCONTRADO');
  console.log('- Badge contador (#cartCount):', cartCount ? '✅ Encontrado' : '❌ NO ENCONTRADO');
  console.log('- Modal carrito (#cartModal):', cartModal ? '✅ Encontrado' : '❌ NO ENCONTRADO');
  
  if (cartBtn) {
    console.log('- Botón carrito HTML:', cartBtn.outerHTML.substring(0, 100) + '...');
    
    // Verificar event listeners
    const listeners = getEventListeners ? getEventListeners(cartBtn) : 'N/A (solo Chrome DevTools)';
    console.log('- Event listeners en botón:', listeners);
  }
  
  // Verificar localStorage
  console.log('\n2. Verificando localStorage:');
  const cartData = localStorage.getItem('techstore_cart_v1');
  console.log('- Carrito guardado:', cartData || 'Vacío');
  
  // Verificar productos
  console.log('\n3. Verificando productos en página:');
  const productCards = document.querySelectorAll('.product-card');
  console.log('- Tarjetas de producto encontradas:', productCards.length);
  
  if (productCards.length > 0) {
    const firstCard = productCards[0];
    console.log('- Primera tarjeta HTML:', firstCard.outerHTML.substring(0, 200) + '...');
    
    const addBtn = firstCard.querySelector('.add-to-cart, .btn-add-cart');
    console.log('- Botón "Agregar" encontrado:', addBtn ? '✅ SÍ' : '❌ NO');
  }
  
  // Verificar scripts cargados
  console.log('\n4. Verificando scripts cargados:');
  const scripts = Array.from(document.querySelectorAll('script[src]'));
  scripts.forEach(script => {
    if (script.src.includes('cart') || script.src.includes('main') || script.src.includes('payment')) {
      console.log('- Script:', script.src);
    }
  });
  
  // Verificar funciones globales
  console.log('\n5. Verificando funciones globales:');
  console.log('- window.openPaymentModal:', typeof window.openPaymentModal);
  console.log('- Swal (SweetAlert2):', typeof Swal);
  
  // Prueba manual del carrito
  console.log('\n6. Para probar manualmente, ejecuta en la consola:');
  console.log('   document.getElementById("cartBtn").click()');
  
  console.log('\n=== FIN DEL DIAGNÓSTICO ===\n');
  
  // Agregar click listener de prueba
  if (cartBtn) {
    console.log('Agregando listener de prueba al botón carrito...');
    cartBtn.addEventListener('click', function(e) {
      console.log('🔔 CLICK DETECTADO en botón carrito!', e);
    });
  }
  
}, 1000);

// Función helper para debugging
window.testCart = function() {
  console.log('🧪 Probando apertura del carrito...');
  const modal = document.getElementById('cartModal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    console.log('✅ Carrito abierto manualmente');
  } else {
    console.error('❌ Modal no encontrado');
  }
};

console.log('💡 Ejecuta testCart() en la consola para abrir el carrito manualmente');