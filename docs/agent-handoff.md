# Agent Handoff - Carmigeli Guilarte Home V1

Fecha: 2026-06-10

## Tarea Cerrada

- Se inicializó Git y se creó baseline en `c15ad26` antes de modificar la app.
- Se reemplazó la plantilla Vite/React por una home bilingüe ES/EN para Carmigeli Guilarte.
- Se creó contenido modular en `src/content/homeContent.ts` y configuración segura en `src/config/siteConfig.ts`.
- Se integraron Framer Motion, GSAP ScrollTrigger, Lenis y Lucide en la experiencia principal.
- Se dejó la sección `#agenda` como UI local lista para conectar calendario/CRM, sin simular captura de leads.
- Se agregaron credenciales visibles con slots para números y enlaces oficiales cuando estén disponibles.
- Se agregó `Service Story Rail V1`: una sección narrativa horizontal en desktop y vertical en mobile para claridad financiera, vivienda y protección.
- Se creó `mediaManifest` para registrar prompts, negative prompts, alt text y estado de assets antes de recibir fotos reales.
- Se agregó `GlassInsightWindow` como patrón de ventanas informativas de cristal no bloqueantes.

## Decisiones Fijadas

- V1 es solo la home de Carmigeli Guilarte; Contigo Plus queda como teaser y siguiente fase.
- La experiencia es Spanish-first con toggle completo a inglés.
- No se usan fotografías en V1; el hero usa un mapa visual de decisiones con iconos y líneas.
- El CTA principal siempre navega a `#agenda`.
- El copy evita promesas absolutas y se mantiene en educación, claridad, planificación personal, vivienda y protección.
- `siteConfig.bookingProvider` queda en `none` hasta conectar Calendly, HighLevel u otra agenda oficial.
- El rail cuenta la historia; las tarjetas actuales de servicios se mantienen como rutas rápidas posteriores.
- En desktop, `ServiceStoryRail` usa GSAP ScrollTrigger con pinning y scrub; en mobile y reduced motion, cae a flujo normal.

## Validación Ejecutada

- `npm run lint` pasó.
- `npm run build` pasó.
- `npm audit --audit-level=moderate` pasó con 0 vulnerabilidades.
- Búsqueda de términos vetados en `src` e `index.html` no devolvió coincidencias.
- Búsqueda de `transition: all`, `letter-spacing` negativo y animación de `width` en JSX no devolvió coincidencias.
- Verificación móvil vía Chrome DevTools Protocol:
  - `innerWidth`, `clientWidth`, `scrollWidth` y `bodyScrollWidth` quedaron en `390`.
  - No se detectaron elementos con overflow horizontal.
  - El toggle EN cambió `document.documentElement.lang` de `es` a `en`.
- Verificación del rail vía Chrome DevTools Protocol:
  - Desktop: el rail pinnea y el track avanza de `0` a aproximadamente `-2713px` durante el scroll.
  - Mobile: `scrollWidth` se mantiene en `390` y no se detecta overflow horizontal.
  - El rail renderiza 4 escenas: 3 servicios y una transición hacia rutas rápidas.

## Archivos Principales Tocados

- `src/App.tsx`
- `src/App.css`
- `src/index.css`
- `src/components/Preloader.tsx`
- `src/components/SmoothScroll.tsx`
- `src/components/ServiceStoryRail.tsx`
- `src/components/GlassInsightWindow.tsx`
- `src/content/homeContent.ts`
- `src/content/mediaManifest.ts`
- `src/config/siteConfig.ts`
- `index.html`
- `package.json`
- `package-lock.json`

## Pendientes Reales

- Conectar calendario oficial en `siteConfig.bookingEmbedUrl` y actualizar `bookingProvider`.
- Agregar números de licencia y enlaces oficiales de verificación en `siteConfig`.
- Reemplazar placeholders del rail por fotos reales o video loops aprobados cuando estén disponibles.
- Definir si el siguiente módulo será landing completa de Contigo Plus, integración CRM/agenda o generación de assets visuales.
- Revisar visualmente en navegador humano antes de producción final, aunque build y CDP ya pasaron.

## Siguiente Módulo Recomendado

Generar o curar los primeros assets visuales para el rail usando `src/content/mediaManifest.ts`, o construir la landing Contigo Plus como página/ruta separada reutilizando el contrato bilingüe y el mismo estándar de compliance.
