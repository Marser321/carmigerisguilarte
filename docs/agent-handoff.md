# Agent Handoff - Carmigeli Guilarte Home V1

Fecha: 2026-06-10

## Tarea Cerrada

- Se inicializó Git y se creó baseline en `c15ad26` antes de modificar la app.
- Se reemplazó la plantilla Vite/React por una home bilingüe ES/EN para Carmigeli Guilarte.
- Se creó contenido modular en `src/content/homeContent.ts` y configuración segura en `src/config/siteConfig.ts`.
- Se integraron Framer Motion, GSAP ScrollTrigger, Lenis y Lucide en la experiencia principal.
- Se dejó la sección `#agenda` como UI local lista para conectar calendario/CRM, sin simular captura de leads.
- Se agregaron credenciales visibles con slots para números y enlaces oficiales cuando estén disponibles.

## Decisiones Fijadas

- V1 es solo la home de Carmigeli Guilarte; Contigo Plus queda como teaser y siguiente fase.
- La experiencia es Spanish-first con toggle completo a inglés.
- No se usan fotografías en V1; el hero usa un mapa visual de decisiones con iconos y líneas.
- El CTA principal siempre navega a `#agenda`.
- El copy evita promesas absolutas y se mantiene en educación, claridad, planificación personal, vivienda y protección.
- `siteConfig.bookingProvider` queda en `none` hasta conectar Calendly, HighLevel u otra agenda oficial.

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

## Archivos Principales Tocados

- `src/App.tsx`
- `src/App.css`
- `src/index.css`
- `src/components/Preloader.tsx`
- `src/components/SmoothScroll.tsx`
- `src/content/homeContent.ts`
- `src/config/siteConfig.ts`
- `index.html`
- `package.json`
- `package-lock.json`

## Pendientes Reales

- Conectar calendario oficial en `siteConfig.bookingEmbedUrl` y actualizar `bookingProvider`.
- Agregar números de licencia y enlaces oficiales de verificación en `siteConfig`.
- Definir si el siguiente módulo será landing completa de Contigo Plus o integración CRM/agenda.
- Revisar visualmente en navegador humano antes de producción final, aunque build y CDP ya pasaron.

## Siguiente Módulo Recomendado

Construir la landing Contigo Plus como página o ruta separada, reutilizando el contrato bilingüe y manteniendo el mismo estándar de compliance: educación financiera, acompañamiento patrimonial, disclaimers visibles y CTA hacia evaluación.
