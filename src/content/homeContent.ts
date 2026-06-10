export type Locale = 'es' | 'en';

export const defaultLocale: Locale = 'es';

type ServiceIcon = 'finances' | 'home' | 'protection';

interface NavItem {
  label: string;
  href: string;
}

interface ServicePath {
  icon: ServiceIcon;
  title: string;
  body: string;
  cta: string;
}

interface StoryScene {
  icon: ServiceIcon;
  mediaId: string;
  kicker: string;
  title: string;
  body: string;
  insightTitle: string;
  insightBody: string;
  cta: string;
  visualLabel: string;
}

interface MethodStep {
  verb: string;
  title: string;
  body: string;
}

interface Credential {
  title: string;
  body: string;
  slotLabel: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

export interface HomeContent {
  seoTitle: string;
  nav: {
    skip: string;
    languageLabel: string;
    items: NavItem[];
  };
  hero: {
    eyebrow: string;
    title: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    proof: string[];
  };
  map: {
    center: string;
    nodes: Array<{
      title: string;
      body: string;
    }>;
  };
  trust: Array<{
    label: string;
    value: string;
  }>;
  services: {
    eyebrow: string;
    title: string;
    body: string;
    paths: ServicePath[];
  };
  storyRail: {
    eyebrow: string;
    title: string;
    body: string;
    progressLabel: string;
    scenes: StoryScene[];
  };
  method: {
    eyebrow: string;
    title: string;
    body: string;
    steps: MethodStep[];
  };
  credentials: {
    eyebrow: string;
    title: string;
    body: string;
    items: Credential[];
    disclaimer: string;
  };
  contigo: {
    eyebrow: string;
    title: string;
    body: string;
    bullets: string[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  agenda: {
    eyebrow: string;
    title: string;
    body: string;
    whatToExpect: string[];
    consent: string;
    statusLabel: string;
    statusValue: string;
  };
  footer: {
    tagline: string;
    legal: string;
  };
}

export const homeContent: Record<Locale, HomeContent> = {
  es: {
    seoTitle: 'Carmigeli Guilarte | Claridad financiera, vivienda y protección',
    nav: {
      skip: 'Saltar al contenido principal',
      languageLabel: 'Cambiar idioma',
      items: [
        { label: 'Servicios', href: '#servicios' },
        { label: 'Método', href: '#metodo' },
        { label: 'Credenciales', href: '#credenciales' },
        { label: 'Agenda', href: '#agenda' },
      ],
    },
    hero: {
      eyebrow: 'Carmigeli Guilarte | Central Florida',
      title: 'De la claridad financiera a la tranquilidad patrimonial.',
      body: 'Acompaño a personas y familias a ordenar sus finanzas, tomar decisiones inmobiliarias con criterio y proteger lo que construyen con orientación clara en español e inglés.',
      primaryCta: 'Agenda tu evaluación',
      secondaryCta: 'Conoce el enfoque',
      proof: ['LPT Realty', 'Licencia de seguros en Florida', 'Español e inglés'],
    },
    map: {
      center: 'Comprender antes de decidir',
      nodes: [
        {
          title: 'Ordenar',
          body: 'Ver qué necesita atención primero.',
        },
        {
          title: 'Planificar',
          body: 'Conectar tus números con la meta de vivienda.',
        },
        {
          title: 'Proteger',
          body: 'Cuidar el patrimonio que estás construyendo.',
        },
      ],
    },
    trust: [
      { label: 'Área', value: 'Orlando, Kissimmee y Florida Central' },
      { label: 'Enfoque', value: 'Educación, claridad y acompañamiento' },
      { label: 'Ruta', value: 'Finanzas, vivienda y protección' },
    ],
    services: {
      eyebrow: 'Tres puertas de entrada',
      title: 'Las decisiones importantes rara vez vienen solas.',
      body: 'La home organiza la conversación en tres rutas prácticas para que cada visitante encuentre el siguiente paso sin sentirse empujado.',
      paths: [
        {
          icon: 'finances',
          title: 'Claridad financiera',
          body: 'Organización, prioridades, hábitos y preparación para decisiones de mayor peso.',
          cta: 'Ordenar mi ruta',
        },
        {
          icon: 'home',
          title: 'Decisión inmobiliaria',
          body: 'Acompañamiento para pensar la compra de vivienda desde tus números, tu etapa y el mercado de Florida.',
          cta: 'Prepararme para comprar',
        },
        {
          icon: 'protection',
          title: 'Protección patrimonial',
          body: 'Orientación sobre coberturas y seguros para cuidar a tu familia y lo que vas construyendo.',
          cta: 'Revisar protección',
        },
      ],
    },
    storyRail: {
      eyebrow: 'Recorrido guiado',
      title: 'Una decisión abre la siguiente.',
      body: 'Antes de elegir una solución, conviene mirar la ruta completa: qué ordenar, qué planificar y qué proteger.',
      progressLabel: 'Etapa',
      scenes: [
        {
          icon: 'finances',
          mediaId: 'financial-clarity-placeholder',
          kicker: 'Ordenar',
          title: 'Primero bajamos el ruido.',
          body: 'La conversación empieza por entender tu etapa actual, tus prioridades y la información que hace falta para avanzar con más calma.',
          insightTitle: 'Ventana de claridad',
          insightBody: 'No se trata de presión. Se trata de saber qué necesita atención primero.',
          cta: 'Empezar por claridad',
          visualLabel: 'Documentos, mapa y luz cálida',
        },
        {
          icon: 'home',
          mediaId: 'real-estate-decision-placeholder',
          kicker: 'Planificar',
          title: 'La vivienda se piensa con contexto.',
          body: 'Comprar una casa no es una decisión aislada. Se conecta con tus números, tu momento familiar y el mercado real de Florida.',
          insightTitle: 'Ventana de criterio',
          insightBody: 'Prepararte también es decidir con calma antes de moverte.',
          cta: 'Preparar mi ruta',
          visualLabel: 'Llaves, líneas de casa y cristal',
        },
        {
          icon: 'protection',
          mediaId: 'family-protection-placeholder',
          kicker: 'Proteger',
          title: 'Lo que construyes necesita cuidado.',
          body: 'Cuando una decisión financiera o inmobiliaria avanza, también cambia lo que conviene proteger para tu familia.',
          insightTitle: 'Ventana de continuidad',
          insightBody: 'Construir sin proteger deja una parte importante abierta.',
          cta: 'Revisar protección',
          visualLabel: 'Hogar, cobertura y calma',
        },
      ],
    },
    method: {
      eyebrow: 'Método',
      title: 'Escuchar, ordenar, decidir y proteger.',
      body: 'El valor no está en sumar servicios, sino en conectar decisiones que en la vida real se afectan entre sí.',
      steps: [
        {
          verb: 'Escuchar',
          title: 'Tu etapa actual',
          body: 'Entender qué te preocupa, qué meta estás mirando y qué información falta.',
        },
        {
          verb: 'Ordenar',
          title: 'Tus prioridades',
          body: 'Separar lo urgente de lo importante para que el camino sea más claro.',
        },
        {
          verb: 'Decidir',
          title: 'Tu próxima acción',
          body: 'Traducir la conversación en una ruta realista y fácil de seguir.',
        },
        {
          verb: 'Proteger',
          title: 'Lo que construyes',
          body: 'Revisar cómo una decisión financiera o inmobiliaria cambia lo que conviene cuidar.',
        },
      ],
    },
    credentials: {
      eyebrow: 'Confianza visible',
      title: 'Licencias, alcance claro y lenguaje sin promesas vacías.',
      body: 'La credibilidad debe verse desde la primera visita: quién acompaña, bajo qué marco trabaja y qué se puede esperar de la evaluación.',
      items: [
        {
          title: 'Real Estate en Florida',
          body: 'Agente con LPT Realty para acompañamiento inmobiliario en Florida Central.',
          slotLabel: 'Número de licencia por conectar',
        },
        {
          title: 'Seguros en Florida',
          body: 'Agente de seguros con alcance para vida, salud y hogar según licencia aplicable.',
          slotLabel: 'Número de licencia por conectar',
        },
        {
          title: 'Orientación educativa',
          body: 'Enfoque de educación financiera y planificación personal, sin promesas absolutas ni resultados garantizados.',
          slotLabel: 'Alcance regulatorio visible',
        },
      ],
      disclaimer: 'Contigo Plus se presenta como una plataforma de educación financiera y acompañamiento patrimonial. No sustituye asesoría legal, fiscal, hipotecaria, de inversión regulada ni otros servicios que requieran una licencia específica.',
    },
    contigo: {
      eyebrow: 'Ruta futura',
      title: 'Contigo Plus como extensión natural del acompañamiento.',
      body: 'La marca personal queda como paraguas de autoridad y Contigo Plus aparece como el espacio de educación, seguimiento y progreso financiero que podrá crecer en el siguiente módulo.',
      bullets: [
        'Diagnóstico de claridad financiera',
        'Recursos y seguimiento por etapas',
        'Puente hacia vivienda y protección familiar',
      ],
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Claridad antes de la primera conversación.',
      items: [
        {
          question: '¿Por dónde empiezo si todavía no estoy lista para comprar?',
          answer: 'Por una evaluación de claridad. La primera conversación ayuda a ordenar prioridades, documentos y próximos pasos antes de tomar una decisión grande.',
        },
        {
          question: '¿Puedo trabajar solo una de las áreas?',
          answer: 'Sí. La ruta integra finanzas, vivienda y protección, pero la evaluación identifica cuál decisión necesita atención ahora.',
        },
        {
          question: '¿La orientación financiera incluye inversiones?',
          answer: 'Esta web habla de educación financiera, organización y planificación personal. Cualquier tema que requiera una licencia específica se delimita o deriva con claridad.',
        },
      ],
    },
    agenda: {
      eyebrow: 'Agenda',
      title: 'Empieza por una evaluación de claridad.',
      body: 'La agenda oficial se conectará aquí. Esta sección queda preparada para una cita de evaluación con consentimiento explícito y expectativas claras.',
      whatToExpect: [
        'Revisar tu etapa actual y tu meta principal.',
        'Identificar qué decisión conviene ordenar primero.',
        'Salir con una ruta inicial, no con presión.',
      ],
      consent: 'Al solicitar una evaluación, el contacto deberá confirmar consentimiento para recibir comunicación relacionada con la cita y podrá detenerla en cualquier momento.',
      statusLabel: 'Integración',
      statusValue: 'Calendario pendiente de conectar',
    },
    footer: {
      tagline: 'Una voz, una guía, un propósito.',
      legal: 'Información educativa para audiencias en Florida. Resultados y elegibilidad varían según situación individual, documentación y terceros involucrados.',
    },
  },
  en: {
    seoTitle: 'Carmigeli Guilarte | Financial Clarity, Home Decisions & Protection',
    nav: {
      skip: 'Skip to main content',
      languageLabel: 'Change language',
      items: [
        { label: 'Services', href: '#servicios' },
        { label: 'Method', href: '#metodo' },
        { label: 'Credentials', href: '#credenciales' },
        { label: 'Schedule', href: '#agenda' },
      ],
    },
    hero: {
      eyebrow: 'Carmigeli Guilarte | Central Florida',
      title: 'From financial clarity to lasting peace of mind.',
      body: 'I help people and families organize their finances, make informed real estate decisions, and protect what they build through clear guidance in Spanish and English.',
      primaryCta: 'Schedule Evaluation',
      secondaryCta: 'Explore The Approach',
      proof: ['LPT Realty', 'Florida insurance license', 'Spanish & English'],
    },
    map: {
      center: 'Understand before deciding',
      nodes: [
        {
          title: 'Organize',
          body: 'See what needs attention first.',
        },
        {
          title: 'Plan',
          body: 'Connect your numbers with the home goal.',
        },
        {
          title: 'Protect',
          body: 'Care for the wealth you are building.',
        },
      ],
    },
    trust: [
      { label: 'Area', value: 'Orlando, Kissimmee & Central Florida' },
      { label: 'Focus', value: 'Education, clarity & guidance' },
      { label: 'Path', value: 'Finances, home & protection' },
    ],
    services: {
      eyebrow: 'Three Ways In',
      title: 'Important decisions rarely arrive alone.',
      body: 'The home page organizes the conversation into three practical paths so each visitor can find the next step without pressure.',
      paths: [
        {
          icon: 'finances',
          title: 'Financial Clarity',
          body: 'Organization, priorities, habits, and preparation for decisions that carry more weight.',
          cta: 'Organize My Path',
        },
        {
          icon: 'home',
          title: 'Real Estate Decisions',
          body: 'Support for thinking through a home purchase with your numbers, life stage, and the Florida market in view.',
          cta: 'Prepare To Buy',
        },
        {
          icon: 'protection',
          title: 'Family Protection',
          body: 'Guidance around coverage and insurance to care for your family and what you are building.',
          cta: 'Review Protection',
        },
      ],
    },
    storyRail: {
      eyebrow: 'Guided Path',
      title: 'One decision opens the next.',
      body: 'Before choosing a solution, it helps to see the full path: what to organize, what to plan, and what to protect.',
      progressLabel: 'Stage',
      scenes: [
        {
          icon: 'finances',
          mediaId: 'financial-clarity-placeholder',
          kicker: 'Organize',
          title: 'First, we lower the noise.',
          body: 'The conversation starts by understanding your current stage, priorities, and the information needed to move forward calmly.',
          insightTitle: 'Clarity Window',
          insightBody: 'This is not about pressure. It is about knowing what needs attention first.',
          cta: 'Start With Clarity',
          visualLabel: 'Documents, map, and warm light',
        },
        {
          icon: 'home',
          mediaId: 'real-estate-decision-placeholder',
          kicker: 'Plan',
          title: 'A home decision needs context.',
          body: 'Buying a home is not isolated. It connects with your numbers, your family stage, and the real Florida market.',
          insightTitle: 'Judgment Window',
          insightBody: 'Preparation is also a way to decide calmly before you move.',
          cta: 'Prepare My Path',
          visualLabel: 'Keys, home lines, and glass',
        },
        {
          icon: 'protection',
          mediaId: 'family-protection-placeholder',
          kicker: 'Protect',
          title: 'What you build deserves care.',
          body: 'When a financial or real estate decision moves forward, what should be protected for your family changes too.',
          insightTitle: 'Continuity Window',
          insightBody: 'Building without protection leaves an important part open.',
          cta: 'Review Protection',
          visualLabel: 'Home, coverage, and calm',
        },
      ],
    },
    method: {
      eyebrow: 'Method',
      title: 'Listen, organize, decide, and protect.',
      body: 'The value is not in stacking services. It is in connecting decisions that affect each other in real life.',
      steps: [
        {
          verb: 'Listen',
          title: 'Your Current Stage',
          body: 'Understand what worries you, what goal you are looking at, and what information is missing.',
        },
        {
          verb: 'Organize',
          title: 'Your Priorities',
          body: 'Separate what is urgent from what matters so the path becomes clearer.',
        },
        {
          verb: 'Decide',
          title: 'Your Next Action',
          body: 'Translate the conversation into a realistic route that is easier to follow.',
        },
        {
          verb: 'Protect',
          title: 'What You Build',
          body: 'Review how a financial or real estate decision changes what should be protected.',
        },
      ],
    },
    credentials: {
      eyebrow: 'Visible Trust',
      title: 'Licenses, clear scope, and no empty promises.',
      body: 'Credibility should be visible from the first visit: who is guiding, what framework applies, and what the evaluation is meant to clarify.',
      items: [
        {
          title: 'Florida Real Estate',
          body: 'Agent with LPT Realty for real estate support in Central Florida.',
          slotLabel: 'License number slot pending',
        },
        {
          title: 'Florida Insurance',
          body: 'Insurance agent with scope for life, health, and home coverage according to the applicable license.',
          slotLabel: 'License number slot pending',
        },
        {
          title: 'Educational Guidance',
          body: 'Financial education and personal planning support, without absolute promises or guaranteed outcomes.',
          slotLabel: 'Regulatory scope visible',
        },
      ],
      disclaimer: 'Contigo Plus is presented as a financial education and wealth guidance platform. It does not replace legal, tax, mortgage, regulated investment, or other services that require a specific license.',
    },
    contigo: {
      eyebrow: 'Future Path',
      title: 'Contigo Plus as the natural extension of guidance.',
      body: 'The personal brand remains the authority layer, while Contigo Plus appears as the education, follow-up, and financial progress space that can grow in the next module.',
      bullets: [
        'Financial clarity evaluation',
        'Resources and staged follow-up',
        'Bridge toward home ownership and family protection',
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Clarity before the first conversation.',
      items: [
        {
          question: 'Where do I start if I am not ready to buy yet?',
          answer: 'Start with a clarity evaluation. The first conversation helps organize priorities, documents, and next steps before a major decision.',
        },
        {
          question: 'Can I work on only one area?',
          answer: 'Yes. The path connects finances, home decisions, and protection, but the evaluation identifies which decision needs attention now.',
        },
        {
          question: 'Does the financial guidance include investments?',
          answer: 'This site refers to financial education, organization, and personal planning support. Any topic requiring a specific license is clearly scoped or referred.',
        },
      ],
    },
    agenda: {
      eyebrow: 'Schedule',
      title: 'Start with a clarity evaluation.',
      body: 'The official calendar will connect here. This section is prepared for an evaluation appointment with explicit consent and clear expectations.',
      whatToExpect: [
        'Review your current stage and main goal.',
        'Identify which decision should be organized first.',
        'Leave with an initial path, not pressure.',
      ],
      consent: 'When requesting an evaluation, the contact will need to confirm consent to receive appointment-related communication and may stop it at any time.',
      statusLabel: 'Integration',
      statusValue: 'Calendar pending connection',
    },
    footer: {
      tagline: 'One voice, one guide, one purpose.',
      legal: 'Educational information for Florida audiences. Results and eligibility vary based on individual situation, documentation, and third parties involved.',
    },
  },
};
