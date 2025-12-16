// public/cliente/main.js
document.addEventListener('DOMContentLoaded', () => {
  // Configuración
  const API_ENDPOINTS = [
    '/api/get_products.php',
    '/public/api/get_products.php',
    '../api/get_products.php',
    'api/get_products.php'
  ];
  
  const productsGrid = document.getElementById('productsGrid');
  const filtersContainer = document.getElementById('filtersContainer');
  const searchInput = document.getElementById('searchInput');
  const cartCountEl = document.getElementById('cartCount');
  const loadingOverlay = document.getElementById('loadingOverlay');

  let products = [];
  let categories = ['Todos'];

  // Carrito (localStorage)
  const CART_KEY = 'techstore_cart_v1';
  let cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  updateCartBadge();

  function updateCartBadge() {
    if (cartCountEl) {
      cartCountEl.textContent = cart.length;
      cartCountEl.style.display = cart.length > 0 ? 'flex' : 'none';
    }
  }

  function showLoading(show = true) {
    if (loadingOverlay) {
      if (show) {
        loadingOverlay.classList.add('active');
      } else {
        loadingOverlay.classList.remove('active');
      }
    }
  }

  function showError(message, debug = null) {
    console.error('Error:', message, debug);
    
    productsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
        <div style="font-size: 48px; margin-bottom: 20px;">⚠️</div>
        <h3 style="color: #ef4444; margin-bottom: 12px;">Error al cargar productos</h3>
        <p style="color: #718096; margin-bottom: 20px;">${message}</p>
        ${debug ? `<details style="margin-top: 20px; text-align: left; background: #f8fafc; padding: 20px; border-radius: 12px;">
          <summary style="cursor: pointer; font-weight: 600; color: #0b72ff;">Ver detalles técnicos</summary>
          <pre style="margin-top: 12px; font-size: 12px; overflow-x: auto;">${JSON.stringify(debug, null, 2)}</pre>
        </details>` : ''}
        <button onclick="location.reload()" class="btn-add-cart" style="margin-top: 20px; max-width: 200px; margin-left: auto; margin-right: auto; display: block;">
          🔄 Reintentar
        </button>
      </div>
    `;
  }

  async function tryFetchFromEndpoint(url) {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        cache: 'no-store'
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      
      if (data.error) {
        console.warn(`API Error from ${url}:`, data);
        return { success: false, error: data.error, debug: data.debug || data };
      }

      if (!Array.isArray(data)) {
        return { success: false, error: 'La respuesta no es un array de productos', debug: data };
      }

      return { success: true, data };

    } catch (error) {
      console.warn(`Failed to fetch from ${url}:`, error);
      return { success: false, error: error.message };
    }
  }

  async function fetchProducts() {
    showLoading(true);
    productsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
        <div class="loading-spinner" style="width: 50px; height: 50px; margin: 0 auto 20px;"></div>
        <p style="color: #718096;">Cargando productos...</p>
      </div>
    `;

    // Intentar con cada endpoint
    for (const endpoint of API_ENDPOINTS) {
      console.log(`Intentando cargar desde: ${endpoint}`);
      const result = await tryFetchFromEndpoint(endpoint);
      
      if (result.success) {
        console.log(`✅ Productos cargados exitosamente desde: ${endpoint}`);
        products = result.data;
        showLoading(false);
        buildCategories();
        renderProducts();
        return;
      }
    }

    // Si llegamos aquí, ningún endpoint funcionó
    showLoading(false);
    showError(
      'No se pudo conectar con el servidor. Verifica que el archivo get_products.php existe y que la base de datos está configurada.',
      {
        endpoints_tried: API_ENDPOINTS,
        current_url: window.location.href,
        suggestion: 'Revisa la consola del navegador para más detalles'
      }
    );
  }

  function buildCategories() {
    const categorySet = new Set(['Todos']);
    products.forEach(p => {
      if (p.categoria) {
        categorySet.add(p.categoria);
      }
    });
    categories = Array.from(categorySet);

    // Renderizar botones de filtro
    filtersContainer.innerHTML = '';
    categories.forEach((cat, index) => {
      const btn = document.createElement('button');
      btn.className = 'filter-btn' + (index === 0 ? ' active' : '');
      btn.dataset.category = cat;
      btn.textContent = cat;
      btn.addEventListener('click', (e) => {
        filtersContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        applyFilters();
      });
      filtersContainer.appendChild(btn);
    });
  }

  function renderProducts() {
    if (!products || products.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
          <div style="font-size: 48px; margin-bottom: 20px;">📦</div>
          <h3 style="color: #2d3748; margin-bottom: 12px;">No hay productos disponibles</h3>
          <p style="color: #718096;">Agrega productos desde el panel de administración.</p>
        </div>
      `;
      return;
    }

    const fragment = document.createDocumentFragment();
    
    products.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.setAttribute('data-name', (p.nombre || '').toLowerCase());
      card.setAttribute('data-category', (p.categoria || '').toLowerCase());
      card.setAttribute('data-id', p.id);

      const imgSrc = p.imagen_url || '/uploads/' + (p.imagen || '');
      const precio = parseFloat(p.precio) || 0;
      const stock = parseInt(p.stock) || 0;
      
      card.innerHTML = `
        <img src="${imgSrc}" 
             class="product-img" 
             alt="${escapeHtml(p.nombre || '')}" 
             onerror="this.onerror=null; this.src='/public/images/placeholder.png';">
        
        <h3>${escapeHtml(p.nombre || 'Sin nombre')}</h3>
        
        ${p.descripcion ? `
          <p style="color: #718096; font-size: 14px; min-height: 40px; margin: 8px 0;">
            ${escapeHtml(p.descripcion)}
          </p>
        ` : ''}
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
          <p class="product-price">S/ ${precio.toFixed(2)}</p>
          ${stock > 0 ? 
            `<span style="font-size: 12px; color: #10b981;">✓ Stock: ${stock}</span>` : 
            `<span style="font-size: 12px; color: #ef4444;">Sin stock</span>`
          }
        </div>
        
        <button class="btn-add-cart add-to-cart" 
                data-id="${p.id}" 
                ${stock <= 0 ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
          ${stock > 0 ? '🛒 Agregar al carrito' : 'Sin stock'}
        </button>
      `;
      
      fragment.appendChild(card);
    });

    productsGrid.innerHTML = '';
    productsGrid.appendChild(fragment);
    applyFilters();
  }

  function applyFilters() {
    const searchTerm = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const activeBtn = filtersContainer.querySelector('.filter-btn.active');
    const activeCategory = activeBtn ? activeBtn.dataset.category.toLowerCase() : 'todos';
    
    const cards = productsGrid.querySelectorAll('.product-card');
    let visibleCount = 0;
    
    cards.forEach(card => {
      const name = card.dataset.name || '';
      const category = card.dataset.category || '';
      
      const matchesSearch = !searchTerm || name.includes(searchTerm);
      const matchesCategory = activeCategory === 'todos' || category === activeCategory;
      
      if (matchesSearch && matchesCategory) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    // Mostrar mensaje si no hay resultados
    const noResultsMsg = productsGrid.querySelector('.no-results-message');
    if (noResultsMsg) {
      noResultsMsg.remove();
    }
    
    if (visibleCount === 0 && cards.length > 0) {
      const msg = document.createElement('div');
      msg.className = 'no-results-message';
      msg.style.cssText = 'grid-column: 1/-1; text-align: center; padding: 60px 20px;';
      msg.innerHTML = `
        <div style="font-size: 48px; margin-bottom: 20px;">🔍</div>
        <h3 style="color: #2d3748; margin-bottom: 12px;">No se encontraron productos</h3>
        <p style="color: #718096;">Intenta con otros términos de búsqueda o categoría.</p>
      `;
      productsGrid.appendChild(msg);
    }
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // Event: Agregar al carrito
  document.addEventListener('click', (e) => {
    if (e.target && e.target.matches('.add-to-cart')) {
      const id = e.target.dataset.id;
      const product = products.find(p => String(p.id) === String(id));
      
      if (!product) {
        console.error('Producto no encontrado');
        return;
      }

      cart.push({
        id: product.id,
        nombre: product.nombre,
        precio: product.precio,
        cantidad: 1
      });
      
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      updateCartBadge();

      // Notificación
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: '¡Agregado al carrito!',
          text: product.nombre,
          showConfirmButton: false,
          timer: 1500,
          toast: true
        });
      } else {
        alert(`✓ ${product.nombre} agregado al carrito`);
      }
    }
  });

  // Event: Búsqueda en tiempo real
  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  // Smooth scroll para links internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Inicializar
  fetchProducts();
});