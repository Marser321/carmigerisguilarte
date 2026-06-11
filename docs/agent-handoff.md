# Agent Handoff - Carmigeli Guilarte Home V1

Fecha: 2026-06-11

## Modulo Cerrado - Efecto Wow (Motion Polish)

- Se implementaron los 15 items del plan "Efecto Wow" en 4 fases: splitter propio de texto (`SplitText.tsx` con variantes mask/scrub, aria-label y fallback reduced-motion), reveal enmascarado en hero y titulos de seccion, dibujo de lineas + pulso viajero en `DecisionMap` (pausado fuera de viewport, sin pulso en movil), manifiesto con palabras que se iluminan por scrub, barra de progreso de scroll, aurora theme-aware en heroes, parallax vertical de imagenes (`.parallax-img`), TrustStrip con regla dorada + wipe, header condensado al scroll, timeline dibujada en Metodo con badges encendidos, atmosfera teal hacia Contigo Plus, `CursorGlow.tsx` (solo pointer fino, sin reduced-motion), FAQ con apertura `grid-template-rows`, underline dibujado en `.text-link` y footer cortina (scrub GSAP `yPercent` 22→0 desktop / 10→0 compacto; se descarto el sticky puro porque `main` es transparente sobre el fondo del shell).
- Extras integrados fuera del plan: `RouteTransition.tsx` (paneles de transicion de ruta), `useMagnetic.ts` (CTAs magneticos via `MagneticLink`) y `BrandSymbol.tsx` (isotipo SVG en header/transiciones).
- Guardrails respetados: solo transform/opacity en scrubs, loops (aurora, pulso) pausados fuera de viewport, todo detras del check de `prefers-reduced-motion` (el `useGSAP` principal hace bail completo).

## Validacion Efecto Wow

- `npm run lint` paso.
- `npm run build` paso (solo el warning conocido de bundle >500 kB por librerias de animacion).
- Verificacion en navegador integrado (pestania oculta: rAF pausado, por lo que las animaciones visuales se validaron por estado de DOM/transform):
  - Footer cortina: transform inicial 10% de la altura del footer y convergencia a ~0 al llegar al final con scroll real.
  - Toggle EN: `html lang` cambia, los SplitText se re-splitean (0 palabras atascadas en opacity 0).
  - Las 5 rutas cargan via SPA con title, H1 y nav activo correctos; `/contigo-plus` aplica `data-theme="contigo"`.
  - Movil 390px: sin overflow horizontal (html y body).
  - Consola limpia en todas las rutas y resizes.
- Pendiente de revision humana: secuencia visual completa (preloader → hero → mapa) y suavidad de scrubs en un navegador visible — la pestania oculta del preview congela rAF y no permite observarla.

## Modulo Cerrado - Service Visual Assets V1

- Se generaron cinco assets WebP estaticos con `imagegen` built-in y se guardaron en `src/assets/generated/`.
- Se amplio `src/content/mediaManifest.ts` con `usage`, `src`, `mobileSrc`, `videoPrompt` y rutas de assets por pagina.
- Se conectaron imagenes al hero/mapa de home, `ServiceStoryRail` y `DetailVisual` con fallback CSS si falta `src`.
- Se mantuvieron las composiciones de vidrio, lineas champagne, iconos Lucide y overlays para legibilidad.
- No se generaron videos reales; los prompts de loops quedaron registrados como `videoPrompt`.

## Validacion Service Visual Assets V1

- `npm run lint` paso.
- `npm run build` paso. Vite emitio solo la advertencia de bundle mayor a 500 kB por librerias de animacion.
- `npm audit --audit-level=moderate` paso con 0 vulnerabilidades.
- Busqueda de terminos vetados en `src` e `index.html` no devolvio coincidencias.
- Verificacion en navegador integrado:
  - `/`, `/finanzas`, `/real-estate`, `/seguros` y `/contigo-plus` cargan assets WebP correctos.
  - Mobile 390px mantiene `scrollWidth` igual a `clientWidth` en las cinco rutas.
  - CTA principal en `/real-estate` navega a `#agenda`.
  - El toggle/rutas mantienen H1, title y nav activo esperados.

## Siguiente Modulo Recomendado - Visuales

- Curar variantes reales cuando lleguen fotos de Carmigeli y reemplazar via `status: 'replaced-by-real-photo'`.
- Generar video loops reales desde `videoPrompt` solo si se acepta el coste/peso multimedia.
- Crear crops 4:5 y 9:16 para tarjetas, social y futuras campanas.

## Modulo Cerrado - Website Core 5 Con Router Ligero

- Se reorganizo la SPA como website modular con cinco rutas reales: `/`, `/finanzas`, `/real-estate`, `/seguros` y `/contigo-plus`.
- Se creo `src/content/siteContent.ts` con `RouteId`, `SiteRoute`, `siteRoutes` y `pageContent: Record<Locale, Record<RouteId, PageContent>>`.
- Se implemento router interno con History API en `src/App.tsx`: `pushState`, `popstate`, enlace activo, scroll top por cambio de ruta y soporte para anchors como `#agenda`.
- La home quedo como portal editorial: hero, confianza, rail narrativo, preview de caminos, teaser de Contigo Plus y agenda compartida.
- Las paginas internas concentran alcance, proceso, disclaimers y CTA sin colapsar todo el contenido en una sola landing.
- `Real Estate` y `Seguros` reutilizan el bloque de credenciales/licencias visibles; Contigo Plus usa tema teal mediante `data-theme="contigo"` y copy educativo.
- Los CTAs globales e internos siguen llevando a `#agenda`; no se simula calendario, captura de leads ni integracion externa.

## Validacion Website Core 5

- `npm run lint` paso.
- `npm run build` paso. Vite emitio solo la advertencia de bundle mayor a 500 kB por las librerias de animacion.
- `npm audit --audit-level=moderate` paso con 0 vulnerabilidades.
- Busqueda de terminos vetados en `src` e `index.html` no devolvio coincidencias.
- Verificacion en navegador integrado:
  - Las cinco rutas directas cargan con `document.title`, `html lang`, H1 y nav activo correctos.
  - Click SPA desde Home a `/real-estate` funciona con `pushState`.
  - Toggle EN actualiza `html lang` y el copy/titulo de ruta.
  - CTA principal navega a `#agenda` en pagina interna.
  - Mobile 390px: rutas sin overflow horizontal de pagina (`scrollWidth` igual a `clientWidth`).

## Siguiente Modulo Recomendado

- Configurar fallback de hosting para que rutas profundas sirvan `index.html` en produccion estatica.
- Convertir cada pagina interna en una experiencia mas rica con assets reales o generados desde `mediaManifest`.
- Crear la landing completa de Contigo Plus cuando se definan oferta, terminos y flujo de evaluacion.
- Conectar calendario oficial en `siteConfig.bookingEmbedUrl` y cambiar `bookingProvider`.
- Completar numeros de licencia y enlaces oficiales de verificacion en `siteConfig`.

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

- Actualizacion Core 5: la app ya no es solo home; queda como website modular con cinco rutas y Contigo Plus como pagina independiente inicial.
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
