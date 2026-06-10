# Visual Content Roadmap - Carmigeli Guilarte

Fecha: 2026-06-10

## Dirección Creativa

La experiencia debe sentirse como asesoría humana, premium y serena para decisiones conectadas: finanzas, vivienda y protección. El sistema visual actual ya funciona con fondo oscuro, líneas de decisión, acentos champagne y tarjetas de cristal. La siguiente fase debe sumar imágenes y loops de video sin convertir la página en una galería decorativa.

Reglas base:

- No incluir texto, números financieros, scores, documentos legibles, marcas de bancos, logos externos ni promesas visuales de resultado.
- Priorizar personas hispanas en Florida Central, interiores sobrios, luz cálida, cristal, escritorio, mapas, llaves, hogares y gestos de acompañamiento.
- Evitar imágenes demasiado stock: usar encuadres cercanos, profundidad de campo, grano fino, luz realista y emoción contenida.
- Mantener espacio negativo para que la UI pueda superponer copy o tarjetas de cristal.
- Generar cada asset en 16:9 para desktop, 4:5 para cards y 9:16 para futuras piezas sociales.

## Módulos De Mejora Cerrables

### 1. Service Story Rail

Una sección horizontal con GSAP ScrollTrigger donde cada servicio ocupa una escena: Ordenar, Planificar, Proteger. El scroll vertical fija la sección y mueve un rail horizontal.

Implementación recomendada:

- Crear `ServiceStoryRail.tsx` y datos en `homeContent`.
- Usar `useGSAP`, `ScrollTrigger`, `pin: true`, `scrub: 1`, `ease: 'none'`.
- En desktop: pinned horizontal scroll.
- En mobile: stack vertical normal con fades.
- Animar solo `transform` y `opacity`.

### 2. Glass Insight Windows

Ventanas tipo pop-up de cristal para microhistorias, objeciones o mini-disclaimers. Funcionan como capas flotantes dentro de cada servicio.

Usos:

- Sobre finanzas: “Primero entendemos qué necesita atención”.
- Sobre vivienda: “Prepararte también es decidir con calma”.
- Sobre protección: “Construir sin proteger deja una parte abierta”.

Implementación recomendada:

- Componente `GlassInsightWindow`.
- Variantes Framer Motion para entrada, hover y reduced motion.
- No usar modales bloqueantes en la home; deben ser ventanas informativas no intrusivas.

### 3. Media Manifest

Crear `src/content/mediaManifest.ts` para registrar assets antes de tener fotos reales.

Campos sugeridos:

- `id`
- `service`
- `kind: 'image' | 'video-loop' | 'placeholder'`
- `aspect`
- `alt`
- `prompt`
- `negativePrompt`
- `status: 'planned' | 'generated' | 'approved' | 'replaced-by-real-photo'`

### 4. Contigo Plus Teaser Motion

Convertir el teaser actual en una transición más memorable: una línea de decisión sale de la marca personal y abre una segunda capa verde/teal para Contigo Plus.

Implementación recomendada:

- Mantenerlo como teaser, no landing completa.
- Usar cambio sutil de variables de color en una sección aislada.
- Animar una línea SVG con `stroke-dashoffset`, o una capa CSS con `scaleX`.

## Prompt Bank - Imágenes

### Hero Abstracto

Prompt:

```text
Cinematic luxury editorial background, abstract decision map made of thin champagne-gold lines over dark glass panels, subtle Central Florida architectural silhouettes, warm reflections, deep navy black atmosphere, premium financial planning aesthetic, realistic light, fine film grain, elegant negative space for website typography, no text, no logos, no numbers, no charts.
```

Negative prompt:

```text
No visible words, no readable documents, no bank logos, no exaggerated wealth symbols, no smiling stock-photo pose, no neon cyber look, no credit-score graphics.
```

Uso:

- Fondo hero alternativo o transición entre secciones.
- Puede reemplazar el mapa actual si se busca más cinematic.

### Claridad Financiera

Prompt:

```text
Cinematic close-up of a Hispanic professional at a dark elegant desk in Central Florida, organizing personal finance documents with a notebook, a closed laptop, a warm table lamp, and a simple hand-drawn planning map, calm focused mood, premium editorial photography, shallow depth of field, realistic skin tones, dark navy and champagne color palette, no readable text, no numbers, no logos.
```

Negative prompt:

```text
No distress exaggeration, no debt letters, no visible account details, no before-and-after graphics, no financial score visuals, no text overlays.
```

Uso:

- Card o escena del servicio “Claridad financiera”.
- Ideal para mostrar orden y calma, no ansiedad.

### Decisión Inmobiliaria

Prompt:

```text
Warm cinematic scene of a Hispanic couple reviewing a Central Florida home option with a trusted advisor at a glass table, soft evening light, subtle house model and keys in the foreground, elegant real estate office atmosphere, hopeful but grounded emotion, premium editorial photography, dark glass and champagne accents, shallow depth of field, no readable documents, no logos, no text.
```

Negative prompt:

```text
No sold sign, no guaranteed approval message, no mortgage rate numbers, no legal document text, no exaggerated luxury mansion.
```

Uso:

- Escena “Planificar”.
- Fondo para scroll lateral de real estate.

### Protección Patrimonial

Prompt:

```text
Cinematic close-up of hands placing house keys beside a clean insurance folder on a dark glass table, warm home light in the background, sense of calm family protection, premium editorial style, Central Florida residential mood, champagne highlights, realistic shadows, shallow depth of field, no readable policy text, no logos, no numbers.
```

Negative prompt:

```text
No fear-based disaster imagery, no medical emergency, no policy numbers, no text overlays, no cartoon shield icons.
```

Uso:

- Escena “Proteger”.
- Puede convivir con iconos Lucide sin competir.

### Acompañamiento Humano

Prompt:

```text
Professional Hispanic female advisor in a refined modern office in Orlando, calmly explaining a plan to a client across a glass desk, warm natural light, elegant plant and architectural lines in the background, trustworthy human expression, premium editorial photography, dark neutral wardrobe, champagne highlights, shallow depth of field, no visible text, no logos.
```

Negative prompt:

```text
No exaggerated corporate handshake, no sales pose, no readable paperwork, no fake certificates, no text overlays.
```

Uso:

- Futuro bloque “Sobre Carmigeli”.
- Reemplazable por foto real cuando llegue el material.

### Contigo Plus

Prompt:

```text
Abstract premium platform scene, layered translucent teal and champagne glass panels forming a guided pathway, subtle financial education workspace elements, calm human-centered technology atmosphere, dark emerald navy background, cinematic lighting, fine grain, no text, no logos, no numbers.
```

Negative prompt:

```text
No crypto imagery, no stock market charts, no visible app UI text, no neon gaming aesthetic, no score graphics.
```

Uso:

- Teaser Contigo Plus.
- Base visual para futura landing.

## Prompt Bank - Video Loops

### Loop Ordenar

Prompt:

```text
Six-second seamless cinematic loop: thin champagne lines slowly align across a dark glass desk, papers and notebook remain softly out of focus, warm light moves gently from left to right, calm financial planning mood, premium editorial style, no text, no logos, no numbers.
```

Motion direction:

- Movimiento casi imperceptible.
- Loop sin corte visible.
- Útil como fondo dentro de tarjeta de cristal.

### Loop Planificar

Prompt:

```text
Six-second seamless cinematic loop: a subtle outline of a Central Florida home appears as light travels along thin champagne architectural lines over a dark glass surface, keys softly blurred in the foreground, hopeful and grounded real estate mood, no text, no logos, no numbers.
```

Motion direction:

- La línea se dibuja con calma.
- No parecer render inmobiliario genérico.

### Loop Proteger

Prompt:

```text
Six-second seamless cinematic loop: warm light passes over house keys and a clean closed folder on dark glass, a soft protective halo reflection appears and fades, premium family protection mood, no text, no logos, no numbers, realistic photography.
```

Motion direction:

- Evitar iconografía obvia de escudo.
- La sensación debe ser calma, no miedo.

## Storytelling En Scroll

Secuencia recomendada:

1. Hero: mapa de decisiones estático/ambiental.
2. Barra de confianza: prueba rápida y sobria.
3. Service Story Rail: el usuario atraviesa tres escenas.
4. Método: convierte emoción en proceso.
5. Credenciales: baja riesgo y sube confianza.
6. Contigo Plus teaser: abre continuidad de producto.
7. Agenda: próxima acción clara.

## Criterios De Aceptación

- La página sigue pasando `npm run lint`, `npm run build` y `npm audit --audit-level=moderate`.
- En mobile no hay scroll horizontal.
- `prefers-reduced-motion` desactiva pinning pesado y loops decorativos.
- Ninguna imagen generada contiene texto legible, marcas, números financieros ni promesas visuales.
- Cada asset tiene `alt` o `alt=""` si es decorativo.
- El CTA principal sigue siendo `#agenda`.

## Generated Assets V1 - 2026-06-10

Primer set de imagenes estaticas generado e integrado en `src/assets/generated/`.
Los prompts base se mantienen en `src/content/mediaManifest.ts` como fuente operativa.

Assets:

- `home-decision-map-v1.webp`: hero/decision map para home.
- `financial-clarity-v1.webp`: claridad financiera para rail y pagina `/finanzas`.
- `real-estate-decision-v1.webp`: decision inmobiliaria para rail y pagina `/real-estate`.
- `family-protection-v1.webp`: proteccion patrimonial para rail y pagina `/seguros`.
- `contigo-plus-platform-v1.webp`: plataforma educativa abstracta para `/contigo-plus`.

Estado:

- `mediaManifest` marca los cinco assets como `status: 'generated'`.
- Los placeholders anteriores se conservan como referencias planificadas y fallback conceptual.
- Los prompts de video-loop quedan registrados como `videoPrompt` para un modulo posterior.
- No se generaron videos reales en esta fase.
