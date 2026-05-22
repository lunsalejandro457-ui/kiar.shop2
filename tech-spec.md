# KIAR™ — Especificación Técnica

## Dependencias

| Paquete | Versión | Justificación |
|---|---|---|
| `react` | ^19.0.0 | Framework UI |
| `react-dom` | ^19.0.0 | Renderizado DOM |
| `react-router-dom` | ^7.0.0 | Routing multi-page (Home + 5 páginas legales) |
| `gsap` | ^3.12.0 | Motor de animación principal + ScrollTrigger |
| `@studio-freight/lenis` | ^1.0.0 | Smooth scroll (integrado con GSAP ScrollTrigger) |
| `lucide-react` | ^0.460.0 | Íconos SVG (Instagram, Facebook, Mail, MessageCircle, Chevron, X, Menu) |
| `tailwindcss` | ^3.4.0 | Estilos utility-first |
| `typescript` | ^5.6.0 | Tipado estático |
| `vite` | ^6.0.0 | Build tool |
| `@vitejs/plugin-react` | ^4.3.0 | Plugin React para Vite |
| `autoprefixer` | ^10.4.0 | Post-processing CSS |
| `postcss` | ^8.4.0 | Procesamiento CSS |

---

## Inventario de Componentes

### Layout (compartidos entre todas las páginas)

| Componente | Fuente | Reutilización | Notas |
|---|---|---|---|
| `Navbar` | Custom | Global | Header fijo con scroll-reveal, menú hamburguesa móvil full-screen overlay. Detecta scroll > 50px para activar fondo blanco + blur. |
| `Footer` | Custom | Global | Logo KIAR™ + Logo SIC, links legales, links sociales, copyright. |
| `WhatsAppButton` | Custom | Global | Botón flotante fijo, posición fixed bottom-right, pulse animation con CSS keyframes. |
| `CookieBanner` | Custom | Global | Banner fijo bottom, dismiss con localStorage, entry animation translateY. |
| `LegalPageLayout` | Custom | 5 páginas legales | Layout común: header fijo, container 800px, botón volver, título, fecha, acordeones, footer simplificado. |

### Secciones (Home — single page, scroll entre secciones)

| Componente | Fuente | Notas |
|---|---|---|
| `HeroSection` | Custom | Grid 2-col desktop, video + overlay textura, logo grande, CTA group, staggered entrance GSAP. |
| `BrandStory` | Custom | Grid 2-col editorial, texto storytelling + composición asimétrica de 3 imágenes, estadísticas. |
| `ProductsSection` | Custom | Imagen hero productos + grid 3 cards + CTA bloque contacto debajo. |
| `CommunitySection` | Custom | Mosaico asimétrico 6 celdas tipo Instagram feed + bloque CTA social. |
| `ContactSection` | Custom | Grid 2-col datos contacto (email + WhatsApp), fondo gray-soft único. |

### Componentes Reutilizables

| Componente | Fuente | Usado por |
|---|---|---|
| `PillButton` | Custom | Hero, Products, Community, Contact, WhatsApp CTA, CookieBanner. Variants: primary (filled black) y outline (border). |
| `ProductCard` | Custom | ProductsSection (×3). Card con imagen, nombre, descripción, badge "Próximamente", hover effects. |
| `SectionLabel` | Custom | Todas las secciones. Label uppercase con letter-spacing, color smoke. |
| `LegalAccordion` | Custom | 5 páginas legales. Single-open, max-height animation, chevron rotation. |
| `AnimatedSection` | Custom | Wrapper alrededor de cada sección. Registra ScrollTrigger para fade-in + slideUp de children. |
| `MobileMenu` | Custom | Navbar. Overlay full-screen, links centrados, font h1 size. |

### Hooks

| Hook | Propósito |
|---|---|
| `useLenis` | Inicializa Lenis, integra con GSAP ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`, cleanup on unmount. Desactiva en móvil si prefers-reduced-motion. |
| `useScrollTrigger` | Wrapper para registrar animaciones GSAP ScrollTrigger en componentes. Maneja cleanup de triggers al unmount. |
| `useCookieConsent` | Lee/escribe localStorage para estado del cookie banner. Retorna `accepted` y función `accept`. |

---

## Plan de Implementación

### Fase 1: Setup y Configuración

1. Inicializar proyecto con `init-webapp.sh`
2. Instalar dependencias adicionales: `react-router-dom`, `gsap`, `@studio-freight/lenis`, `lucide-react`
3. Configurar React Router en `main.tsx` (BrowserRouter)
4. Configurar Google Fonts (Plus Jakarta Sans) y @font-face para Clash Display
5. Configurar Tailwind theme extend con todos los design tokens (colores, tipografía, spacing, border-radius)
6. Copiar assets (imágenes subidas) a `public/assets/`

### Fase 2: Layout Global y Componentes Base

7. Implementar `Navbar` — scroll detection, fondo blur, menú hamburguesa móvil
8. Implementar `Footer` — logo SIC, links legales, sociales
9. Implementar `WhatsAppButton` — botón flotante fijo con pulse animation
10. Implementar `CookieBanner` — localStorage, dismiss animation
11. Implementar `PillButton`, `SectionLabel` — componentes atómicos
12. Implementar `AnimatedSection` wrapper — integración GSAP ScrollTrigger reutilizable
13. Implementar `useLenis` hook — smooth scroll global

### Fase 3: Secciones de la Home

14. Implementar `HeroSection` — layout 2-col, video autoplay, textura overlay, staggered entrance
15. Implementar `BrandStory` — storytelling + grid editorial de imágenes, estadísticas
16. Implementar `ProductCard` + `ProductsSection` — grid 3 cards, imagen hero, CTA bloque
17. Implementar `CommunitySection` — mosaico asimétrico 6 celdas, botones sociales
18. Implementar `ContactSection` — grid contacto, fondo gray-soft

### Fase 4: Páginas Legales

19. Implementar `LegalAccordion` — single-open, animated panel
20. Implementar `LegalPageLayout` — layout común con contenido parametrizado
21. Crear 5 páginas legales con contenido específico: `/privacidad`, `/datos-personales`, `/terminos`, `/envios`, `/cookies`

### Fase 5: Animaciones y Polish

22. Implementar todas las animaciones GSAP ScrollTrigger en cada sección (entrada, stagger)
23. Implementar animaciones de entrada del Hero (page load sequence)
24. Implementar entry animation del CookieBanner
25. Implementar hover effects en cards, botones, enlaces
26. Verificar responsive behavior (desktop / tablet / mobile)
27. Verificar prefers-reduced-motion

### Fase 6: Build y Deploy

28. Build de producción con `npm run build`
29. Verificar que todas las rutas legales funcionen (SPA routing)
30. Deploy

---

## Decisiones Técnicas Clave

### Routing: React Router (Multi-page SPA)

Aunque la experiencia principal es single-page scroll, las 5 páginas legales requieren URLs independientes para SEO y compliance. React Router con BrowserRouter maneja `/privacidad`, `/datos-personales`, `/terminos`, `/envios`, `/cookies` como rutas separadas. Todas comparten Navbar, Footer, WhatsAppButton y CookieBanner.

### Animaciones: GSAP + ScrollTrigger (imperativo en useEffect)

Todas las animaciones se manejan imperativamente dentro de `useEffect`, no como props de componente. Esto aplica para:
- Staggered entrance del Hero (timeline GSAP)
- ScrollTrigger en cada sección (via `useScrollTrigger` hook o directamente en useEffect)
- Animaciones del LegalAccordion (height + opacity)
- Entry animation del CookieBanner

No se usa Framer Motion para evitar duplicación de librerías de animación. GSAP cubre todos los casos.

### Smooth Scroll: Lenis integrado con GSAP

Lenis se inicializa una sola vez en el nivel más alto (App.tsx o hook global). Se conecta con GSAP ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)` y `gsap.ticker.add((time) => lenis.raf(time * 1000))`. Esto asegura que ScrollTrigger funcione correctamente con smooth scroll.

### Imágenes: `public/assets/` (no importadas)

Las imágenes se copian al directorio `public/assets/` y se referencian por ruta absoluta (`/assets/...`). Esto incluye las imágenes subidas por el usuario y las generadas. No se importan como módulos para evitar procesamiento innecesario por Vite.

### Videos: `<video>` nativo con atributos HTML5

Los videos se incrustan con el elemento `<video>` nativo, autoplay, muted, loop, playsInline. Se referencian desde `public/assets/`.
