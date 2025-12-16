<?php

require_once __DIR__ . "/../conexion.php";
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />


<script async src="https://www.googletagmanager.com/gtag/js?id=G-DP8XFZVSDK"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-DP8XFZVSDK');
</script>



<title>TechStore Perú | Componentes para PC, Hardware Gamer y Servicio Técnico</title>

<meta name="description" content="TechStore Perú: Venta de componentes para PC, hardware gamer, repuestos, laptops y servicio técnico profesional en Lima. Envíos a todo el Perú. Productos garantizados.">

<meta name="keywords" content="componentes pc peru, hardware gamer peru, tienda de computo peru, comprar hardware lima, tienda de computo online peru, pc gamer peru, armado de pc gamer peru, accesorios pc gamer peru, repuestos para computadora peru, tarjeta grafica peru, gpu peru, procesadores ryzen peru, procesadores intel peru, pc gamer barata peru, hardware para gamers, memoria ram gamer peru, placas madre peru, reparacion de computadoras lima, mantenimiento de pc lima, servicio tecnico de laptops peru, formateo de computadoras lima, pc no enciende lima, laptops peru, laptops gamer peru, monitores gamer peru, teclados mecanicos peru, audifonos gamer peru, fuentes de poder peru">

<meta name="author" content="TechStore Perú">

<meta name="robots" content="index, follow">

<link rel="canonical" href="https://techstore.pe/" />

<meta name="viewport" content="width=device-width, initial-scale=1.0">


<meta property="og:title" content="TechStore Perú - Componentes para PC y Servicio Técnico" />
<meta property="og:description" content="Tienda de hardware, componentes para PC y reparación técnica en Lima. Envíos a todo el Perú." />
<meta property="og:image" content="https://techstore.pe/public/images/preview.jpg" />
<meta property="og:url" content="https://techstore.pe/" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="es_PE" />


<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="TechStore Perú - Componentes para PC y Servicio Técnico">
<meta name="twitter:description" content="Venta de hardware gamer, componentes para PC y servicio técnico profesional en Lima, Perú.">
<meta name="twitter:image" content="https://techstore.pe/public/images/preview.jpg">


<link rel="icon" type="image/png" sizes="32x32" href="/public/favicon.png">

<link rel="stylesheet" href="../cliente/style.css" />


<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Store",
  "name": "TechStore Perú",
  "image": "https://techstore.pe/public/images/preview.jpg",
  "description": "Venta de componentes para PC, hardware gamer y servicio técnico en Lima, Perú.",
  "@id": "https://techstore.pe",
  "url": "https://techstore.pe",
  "telephone": "+51 920 011 639",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Lima, Perú",
    "addressLocality": "Lima",
    "addressCountry": "PE"
  },
  "openingHours": "Mo-Sa 09:00-19:00",
  "sameAs": [
    "https://facebook.com/tutienda",
    "https://instagram.com/tutienda"
  ]
}
</script>

</head>
<body>
  <div id="loadingOverlay" class="loading-overlay">
    <div class="loading-spinner"></div>
    <p>Cargando...</p>
  </div>

  <header class="header">
    <div class="header-container">
      <a href="../cliente/index.php" class="logo">
        <img src="../cliente/logo.png" alt="TechStore" />
      </a>
      <nav class="nav">
        <a href="#productos">Componentes</a>
        <a href="#reparacion">Reparación</a>
        <a href="#contacto">Contacto</a>
      </nav>
      <div class="header-actions">
        <button class="icon-btn" id="cartBtn" aria-label="Carrito">
          🛒
          <span class="cart-badge" id="cartCount">0</span>
        </button>
        <div id="userSection">
          <button class="user-btn" id="loginBtn">Iniciar Sesión</button>
        </div>
        <button class="menu-toggle" aria-label="Menú">☰</button>
      </div>
    </div>
  </header>

  <main>
<section class="hero">
  <div class="hero-container">
    <h1>Componentes PC de Alta Calidad</h1>
    <h2>Reparación profesional de celulares y computadoras</h2>
    <div class="hero-cta">
      <a href="#productos" class="btn btn-white">Ver Productos</a>
      <a href="#reparacion" class="btn btn-outline-white">Servicios de Reparación</a>
    </div>
  </div>
</section>


    <section class="section" id="productos">
      <div class="container">
        <h2 class="section-title">Nuestros Componentes</h2>
        <h4 class="section-subtitulo">los mejores componentes del mercado</h4>

        <!-- Barra de búsqueda -->
        <div class="search-container">
          <input type="text" id="searchInput" class="search-input" placeholder="🔍 Buscar productos...">
        </div>

        <div class="filters-container" id="filtersContainer">
          <button class="filter-btn active" data-category="Todos">Todos</button>
        </div>

        <div class="products-grid" id="productsGrid">

          <?php
          $sql = "SELECT * FROM productos ORDER BY id DESC";
          $res = $conn->query($sql);

          if ($res->num_rows > 0):
              while ($p = $res->fetch_assoc()):
                  $img = "/../uploads/" . $p['imagen'];
          ?>
              <div class="product-card" 
                   data-id="<?= $p['id'] ?>"
                   data-name="<?= strtolower($p['nombre']) ?>" 
                   data-category="<?= strtolower($p['categoria']) ?>"
                   data-precio="<?= $p['precio'] ?>"
                   data-imagen="<?= $img ?>">
                <img src="<?= $img ?>" class="product-img" alt="<?= $p['nombre'] ?>" onerror="this.src='/public/images/placeholder.png'">
                <h3><?= $p['nombre'] ?></h3>
                <?php if (!empty($p['descripcion'])): ?>
                  <p style="color: #718096; font-size: 14px; min-height: 40px; margin: 8px 0;">
                    <?= htmlspecialchars(substr($p['descripcion'], 0, 80)) . (strlen($p['descripcion']) > 80 ? '...' : '') ?>
                  </p>
                <?php endif; ?>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
                  <p class="product-price">S/ <?= number_format($p['precio'], 2) ?></p>
                  <?php if (isset($p['stock']) && $p['stock'] > 0): ?>
                    <span style="font-size: 12px; color: #10b981;">✓ Stock: <?= $p['stock'] ?></span>
                  <?php else: ?>
                    <span style="font-size: 12px; color: #ef4444;">Sin stock</span>
                  <?php endif; ?>
                </div>
                <button class="btn-add-cart add-to-cart" 
                        data-id="<?= $p['id'] ?>"
                        <?= (isset($p['stock']) && $p['stock'] <= 0) ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : '' ?>>
                  <?= (isset($p['stock']) && $p['stock'] > 0) ? '🛒 Agregar al carrito' : 'Sin stock' ?>
                </button>
              </div>
          <?php
              endwhile;
          else:
          ?>
            <p style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">No hay productos disponibles.</p>
          <?php endif; ?>

        </div>
      </div>
    </section>

    <section class="section bg-light" id="reparacion">
      <div class="container">
        <h2 class="section-title">Servicios de Reparación</h2>
        <p class="section-subtitle">Diagnóstico gratuito en 30 minutos ⚡</p>

        <div class="services-grid">
          <div class="service-card">
            <div class="service-icon-bg">
              <img src="https://cdn-icons-png.flaticon.com/512/1828/1828843.png" alt="Reparación de Celulares">
            </div>
            <h3>Reparación de Celulares</h3>
            <p>Pantallas, baterías, cámaras y software. Servicio rápido con repuestos originales y garantía.</p>
            <a href="https://wa.me/51920011639?text=Hola,%20quiero%20solicitar%20reparación%20de%20celular" class="btn-service">Solicitar servicio</a>
          </div>

          <div class="service-card">
            <div class="service-icon-bg">
              <img src="https://cdn-icons-png.flaticon.com/512/861/861061.png" alt="Reparación de PCs">
            </div>
            <h3>Reparación de PCs</h3>
            <p>Reparación de hardware, limpieza, instalación de sistemas y optimización de rendimiento.</p>
            <a href="https://wa.me/51920011639?text=Hola,%20necesito%20reparación%20de%20PC" class="btn-service">Agendar reparación</a>
          </div>

          <div class="service-card">
            <div class="service-icon-bg">
              <img src="https://cdn-icons-png.flaticon.com/512/159/159806.png" alt="Mantenimiento">
            </div>
            <h3>Mantenimiento Preventivo</h3>
            <p>Evita fallos con limpieza técnica, actualización de software y control de temperatura.</p>
            <a href="https://wa.me/51920011639?text=Quisiera%20información%20sobre%20mantenimiento%20preventivo" class="btn-service">Más información</a>
          </div>

          <div class="service-card">
            <div class="service-icon-bg">
              <img src="https://cdn-icons-png.flaticon.com/512/3068/3068160.png" alt="Recuperación">
            </div>
            <h3>Recuperación de Datos</h3>
            <p>Recuperamos información de discos duros, memorias USB y tarjetas SD dañadas o formateadas.</p>
            <a href="https://wa.me/51920011639?text=Necesito%20ayuda%20con%20recuperación%20de%20datos" class="btn-service">Consultar ahora</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer" id="contacto">
    <div class="footer-content">
      <div class="footer-section">
        <h4>Acerca de TechStore</h4>
        <p class="footer-about-text">
          Tu tienda de confianza para componentes PC y servicios de reparación profesional.
        </p>
      </div>

      <div class="footer-section">
        <h4>Enlaces Rápidos</h4>
        <ul>
          <li><a href="#productos">Productos</a></li>
          <li><a href="#reparacion">Reparación</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </div>

      <div class="footer-section">
        <h4>Categorías</h4>
        <ul id="footerCategories">
          <li><a href="#">Procesadores</a></li>
          <li><a href="#">Tarjetas Gráficas</a></li>
          <li><a href="#">Memorias RAM</a></li>
          <li><a href="#">Almacenamiento</a></li>
        </ul>
      </div>

      <div class="footer-section">
        <h4>Contacto</h4>
        <ul>
          <li><a href="tel:+51920011639">📞 +51 920 011 639</a></li>
          <li><a href="mailto:info@techstore.pe">📧 info@techstore.pe</a></li>
          <li>📍 Lima, Perú</li>
          <li>🕐 Lun-Sab 9am-7pm</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">© 2025 TechStore. Todos los derechos reservados</div>
  </footer>

  <script src="../cliente/main.js"></script>
  <script src="../cliente/card.js"></script>
  <script src="../cliente/payments.js"></script>
  <script src="../cliente/auth.js"></script>
</body>
</html>