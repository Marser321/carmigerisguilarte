# Guardarraíles de Marca, Compliance e Imágenes - Carmigeli Guilarte & Contigo Plus

Este documento sirve como directriz persistente de contexto (guardarraíl) para cualquier agente de IA o modelo que audite, edite o expanda este repositorio. Debe ser leído y respetado estrictamente en cada fase de desarrollo.

---

## 1. Compliance Legal y Publicitario (Reglas de Oro)

Para evitar bloqueos de cuentas en Meta Ads, pasarelas de pago (Stripe) y carriers de telefonía (A2P 10DLC), se prohíbe el uso de ciertas expresiones transaccionales. El servicio real debe enfocarse en **educación, planificación y acompañamiento patrimonial**.

### Expresiones Vetadas y Reemplazos
*   **VETADO:** "Reparación de crédito", "Credit Repair", "Borrar deudas", "Limpiar historial", "Subir score garantizado", "Aprobación de casa garantizada".
*   **PERMITIDO:** "Educación crediticia", "Fortalecimiento del perfil financiero", "Organización financiera para comprar casa", "Preparación para financiamiento", "Ruta de progreso financiero", "Evaluación de claridad financiera".

### Disclosures y Licencias Obligatorias
*   En la web personal de Carmigeli Guilarte, deben figurar de forma visible sus licencias oficiales vigentes en Florida:
    *   **Real Estate:** Agente con LPT Realty (Orlando/Florida Central).
    *   **Seguros:** Agente de Seguros con licencia activa (Seguros de Vida, Salud y Hogar).
*   En Contigo Plus, debe aparecer un descargo de responsabilidad (disclaimer) que aclare:
    *   *"Contigo Plus es una plataforma de educación financiera y acompañamiento. No constituimos una entidad de asesoría de inversión regulada por la SEC ni ofrecemos servicios de reparación de crédito tradicionales bajo falsas promesas de resultados."*

---

## 2. Puntos de Dolor y Mensajes Clave

El copywriting debe apelar al dolor del cliente de forma empática y sin juzgar, estructurado en tres pilares:
1.  **Orden (Finanzas):** *"No te hace falta más presión; te hace falta una ruta."*
2.  **Planificación (Real Estate):** *"Comprende tus opciones antes de decidir. Prepárate para calificar con solidez."*
3.  **Protección (Seguros):** *"Construir patrimonio sin protegerlo deja tu esfuerzo a mitad de camino."*

---

## 3. Catálogo de Prompts para Generación de Imágenes (Dolores y Metas)

Estas imágenes han sido diseñadas bajo el marco conceptual de los dolores del cliente. Deben ser generadas e incorporadas como recursos visuales con transiciones sutiles (cadencias) en el scroll.

### Prompt 1: Dolor de "Bloqueo e Invisibilidad" (Finanzas)
*   **Concepto:** Transmitir la sensación de trabajar duro sin ver progreso.
*   **Prompt:** `A close-up cinematic photo of a professional Hispanic man in Orlando looking tired, sitting at a desk at night with an open laptop, warm light from the screen reflecting on his face, dark ambient background, realistic, film grain, highly detailed, raw styling, focused on emotional exhaustion, 8k resolution.`

### Prompt 2: Dolor del "Miedo al Rechazo" (Real Estate)
*   **Concepto:** Una familia anhelando un hogar estable que siente lejano.
*   **Prompt:** `Cinematic atmospheric shot of a young Hispanic couple with a child sitting inside a car looking out the window at a beautiful suburban family home in Central Florida, soft rain droplets on the car window, warm golden light inside the house window, twilight background, melancholic yet hopeful mood, depth of field, photorealistic.`

### Prompt 3: La Meta del "Acompañamiento Humano" (Contigo Plus)
*   **Concepto:** Carmigeli explicando con calma y claridad, rompiendo la barrera de desconfianza.
*   **Prompt:** `A professional and warm Hispanic female financial advisor with long dark hair, smiling gently, talking to a client in a modern, bright office in Orlando, Florida. Sun rays coming through window, large green plant in the background, elegant luxury minimalist aesthetic, high-end photography, soft focus, authentic emotion.`

### Prompt 4: La Tranquilidad y la "Protección Patrimonial" (Seguros)
*   **Concepto:** La familia protegida en su hogar, paz mental.
*   **Prompt:** `A beautiful Florida modern house exterior during golden hour, a Hispanic family playing in the front yard with a dog, warm sunlight filtering through palm trees, peaceful, safe, high-end real estate photography, editorial design, rich colors, feeling of financial security and protection.`

---

## 4. Estándar de Animaciones y Micro-Interacciones

El repositorio utiliza **GSAP** y **Framer Motion** bajo las directrices de `premium-frontend-ui`:
1.  **Entrada:** Usar `Preloader` para la revelación inicial.
2.  **Scroll:** Smooth scroll gestionado con `Lenis`, coordinado con `ScrollTrigger` para que no haya descalces de cuadros de animación.
3.  **Propiedades:** Animar únicamente `opacity` y `transform` (GPU accelerated). Evitar transiciones de `width`, `height`, `margin` o `top/left` que fuercen relayouts en el navegador.
4.  **Resorte:** Configurar físicas de spring en botones e interactivos para sensaciones táctiles premium.
5.  **Accesibilidad:** Respetar la consulta `@media (prefers-reduced-motion: reduce)`.
