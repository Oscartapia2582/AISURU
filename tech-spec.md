# Tech Spec — Maren

## Dependencias

| Paquete | Versión | Propósito |
|---------|---------|-----------|
| react | ^19.0.0 | Framework UI |
| react-dom | ^19.0.0 | Renderizado DOM |
| vite | ^6.3.0 | Bundler / dev server |
| @vitejs/plugin-react | ^4.4.0 | Plugin React para Vite |
| tailwindcss | ^4.1.0 | Estilos utilitarios |
| @tailwindcss/vite | ^4.1.0 | Integración Tailwind con Vite |
| gsap | ^3.12.0 | Motor de animación (ScrollTrigger, SplitText) |
| lenis | ^1.2.0 | Smooth scroll con inercia |
| imagesloaded | ^5.0.0 | Detección de carga de imágenes (grid parallax) |
| typescript | ^5.7.0 | Tipado estático |
| @types/react | ^19.0.0 | Tipos React |
| @types/react-dom | ^19.0.0 | Tipos ReactDOM |
| @types/imagesloaded | ^5.0.0 | Tipos imagesloaded |

**Nota sobre shadcn/ui**: No se instala. El diseño es editorial/lujo con componentes 100% custom. No hay formularios complejos, tablas ni dialogs nativos que justifiquen la librería.

---

## Inventario de Componentes

### Layout (compartidos)

| Componente | Fuente | Reutilización | Notas |
|------------|--------|---------------|-------|
| Navigation | Custom | Único (shared) | Header fijo, 3 zonas, mega menu hover, drawer móvil fullscreen |
| Footer | Custom | Único (shared) | Grid 4 columnas, accordions en móvil |

### Secciones (página Home)

| Componente | Fuente | Notas |
|------------|--------|-------|
| HeroSection | Custom | Video fullscreen + overlay + split-text |
| EditorialFeature | Custom | Grid 2 cols asimétrico, imagen + texto |
| ParallaxGridGallery | Custom | Grid CSS 16 fracs, celdas con parallax independiente |
| ProductCarousel | Custom | Scroll horizontal snap, flechas navegación |
| LifestyleHotspots | Custom | Imagen full-width + hotspots absolutos con tooltip |
| BrandStory | Custom | Bloque centrado texto-only sobre fondo Warm Sand |
| LogoCloud | Custom | Track duplicado para scroll infinito CSS puro |
| SplitFeature | Custom | Grid 50/50, imagen + contenido |
| Testimonials | Custom | Grid 3 cards con quote + avatar |
| NewsletterSection | Custom | Formulario centrado, input underline |

### Componentes Reutilizables

| Componente | Fuente | Usado por | Notas |
|------------|--------|-----------|-------|
| SplitRevealHeading | Custom | 8 secciones | Wrapper de heading que aplica SplitText + ScrollTrigger vía data attribute. Recibe children (heading), opcionalmente props de override para duration/stagger/ease/rotation |
| AnimatedSection | Custom | Todas las secciones | Wrapper que orquesta fade-up escalonado de hijos. Expone variantes: 'fadeUp' (Pattern A), 'scaleReveal' (Pattern B) |
| ParallaxCell | Custom | ParallaxGridGallery | Celda individual del grid con imagen background y parallax GSAP scrub. Espera a imagesloaded antes de inicializar ScrollTrigger |
| ProductCard | Custom | ProductCarousel | Imagen + nombre + precio, hover zoom |
| HotspotMarker | Custom | LifestyleHotspots | Punto pulsante CSS + tooltip hover/tap |
| Button | Custom | Global | Variantes: primaryDark, primaryLight, ghost, textLink |
| MobileMenu | Custom | Navigation | Overlay fullscreen con stagger GSAP |
| QuickViewPanel | Custom | Global (trigger desde ProductCard/Hotspot) | Panel lateral 50% desktop / fullscreen móvil |
| CartDrawer | Custom | Global (trigger desde nav) | Drawer derecho 420px desktop / fullscreen móvil |
| MegaMenu | Custom | Navigation | Dropdown 100vw bajo nav, 4 columnas + imagen featured |

### Hooks

| Hook | Propósito |
|------|-----------|
| useLenis | Inicializa Lenis, expone instance para pausar/resume (modales), sincroniza con GSAP ScrollTrigger |
| useScrollDirection | Detecta dirección de scroll para lógica de nav (ya transparente, solo refuerzo) |

---

## Plan de Animaciones

| Animación | Librería | Enfoque de Implementación | Complejidad |
|-----------|----------|---------------------------|-------------|
| SplitText Word Reveal | GSAP + SplitText | Componente SplitRevealHeading: SplitText.split({type:'words', mask:'words'}) + gsap.from() con yPercent/rotation. ScrollTrigger dispara una sola vez. | 🔒 Alta |
| Cinematic Parallax Grid | GSAP ScrollTrigger (scrub) | ParallaxCell: cada imagen tiene un ScrollTrigger con scrub:true, animando yPercent (-N a +N). imagesloaded garantiza cálculo correcto de posiciones. | 🔒 Alta |
| Hotspot Pulse | CSS @keyframes | Pseudo-elemento ::before con keyframes scale(1)->scale(2.5) + opacity. Puramente CSS, sin JS. | Baja |
| Hero entrance sequence | GSAP timeline | Timeline secuencial: SplitText heading → fade subheading → fade CTAs. Dispara on mount, no scroll. | Media |
| Scroll fade-up (Pattern A) | GSAP ScrollTrigger | AnimatedSection envuelve hijos, aplica stagger con opacity/translateY. ScrollTrigger once:true. | Baja |
| Scale reveal (Pattern B) | GSAP ScrollTrigger | Variante de AnimatedSection: opacity + scale en lugar de translateY. | Baja |
| Hero parallax + overlay | GSAP ScrollTrigger (scrub) | ScrollTrigger scrub en video container: yPercent 0→10 y overlay opacity +0.1. | Media |
| Mobile menu stagger | GSAP | Timeline al abrir: stagger translateY(40px)→0. Reverse al cerrar. | Media |
| QuickView / Cart slide | GSAP | translateX(100%)→0, power3.out. Overlay opacity 0→1. | Media |
| MegaMenu dropdown | GSAP | Opacity + translateY(-10px)→0, mouseenter/mouseleave con debounce. | Baja |
| Logo cloud infinite scroll | CSS animation | Track duplicado, translateX(0)→(-50%), animation infinite linear 30s. Pause on hover. | Baja |
| Product carousel scroll | CSS scroll-snap | scroll-snap-type: x mandatory. Flechas JS hacen scrollBy. Sin librería carousel. | Baja |
| Hover states (cards, nav, buttons) | CSS transitions | Transiciones CSS puras: transform, opacity, border-color. | Baja |
| Reduced motion | CSS + GSAP context | GSAP matchMedia detecta prefers-reduced-motion. CSS @media reduce reemplaza animaciones por instantáneas. | Media |

---

## Estado y Lógica — Arquitectura

El proyecto es una **single-page estática** sin backend, pero con múltiples overlays interactivos que comparten estado. Se usa React Context (no se justifica Zustand/Redux para 3 overlays).

### Estructura de Estado

**CartContext**: Estado del carrito (items, cantidades, subtotal), funciones add/remove/updateQuantity. Persistido en localStorage.

**UIContext**: Estado booleano de overlays (cartOpen, quickViewProduct, mobileMenuOpen, megaMenuOpen). Solo uno abierto a la vez — abrir cualquiera cierra los demás y pausa Lenis.

**Sincronización Lenis ↔ Overlays**: useLenis escucha cambios en UIContext. Cuando un overlay se abre, llama lenis.stop(). Al cerrar, lenis.start(). Esto previene scroll de fondo sin hacks de overflow:hidden.

### Flujo de Datos

ProductCard → onQuickView → UIContext.setQuickViewProduct(id) → QuickViewPanel renderiza con datos del producto.
HotspotMarker → onQuickAdd → CartContext.addItem(product) → CartDrawer se abre automáticamente.
Navigation cart icon → UIContext.setCartOpen(true).

### Productos

Los productos se definen como un **array estático** en `data/products.ts`. Cada producto: id, name, price, description, images, colors, category. No hay fetching ni API.

---

## Otras Decisiones Clave

### Imágenes: background CSS vs elemento `<img>`

El grid parallax usa imágenes como `background-image` con `background-size: cover`. Esto permite que el contenedor defina el tamaño mientras la imagen se desplaza vía parallax (transform en el elemento de imagen). Las demás secciones usan `<img>` con `object-fit: cover` (más semántico y accesible).

### Fuentes: Google Fonts vía `@fontsource` vs CDN

Se usa Google Fonts directamente en `index.html` con `<link>` (preload de Cormorant Garamond Light e Inter Regular/Medium). El hero video es el elemento más pesado; las fuentes deben cargar antes que el video para que SplitText funcione inmediatamente.

### ScrollTrigger + Lenis: integración

Lenis debe conectar con GSAP ticker vía `lenis.on('scroll', ScrollTrigger.update)` y `gsap.ticker.add((time) => lenis.raf(time * 1000))`. Esto se configura una sola vez en useLenis. Todas las animaciones ScrollTrigger dependen de este puente.

### Vite vs Next.js

Vite puro (no Next.js). Es una single-page sin routing, sin SSR, sin API routes. Vite ofrece HMR más rápido y configuración mínima para este caso de uso.
