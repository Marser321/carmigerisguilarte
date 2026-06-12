export type Locale = 'es' | 'en';

export const defaultLocale: Locale = 'es';

type ServiceIcon = 'finances' | 'home' | 'protection';
type PossibilityIcon = ServiceIcon | 'community';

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

interface AboutChapter {
  verb: string;
  title: string;
  body: string;
}

interface PossibilityItem {
  icon: PossibilityIcon;
  mediaId: string;
  kicker: string;
  title: string;
  body: string;
  cta: string;
  href: string;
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
  manifesto: {
    highlight: string;
    lede: string;
    footer: string;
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
  about: {
    eyebrow: string;
    title: string;
    body: string;
    quote: string;
    mediaId: string;
    imageLabel: string;
    chapters: AboutChapter[];
  };
  services: {
    eyebrow: string;
    title: string;
    body: string;
    paths: ServicePath[];
  };
  synergy: {
    center: string;
    ariaLabel: string;
    nodes: Array<{
      verb: string;
      note: string;
    }>;
    links: string[];
    caption: string;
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
  possibilities: {
    eyebrow: string;
    title: string;
    body: string;
    items: PossibilityItem[];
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
    seoTitle: 'Carmigeli Guilarte | Finanzas, vivienda y protección en Florida',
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
      title: 'Ordena tu camino antes de decidir tu próximo hogar.',
      body: 'Acompaño a familias latinas en Central Florida a entender su etapa financiera, prepararse para comprar con criterio y proteger lo que están construyendo, en español e inglés.',
      primaryCta: 'Agendar evaluación de claridad',
      secondaryCta: 'Ver cómo se conecta todo',
      proof: ['LPT Realty', 'Seguros según licencia aplicable', 'Guía en español e inglés'],
    },
    manifesto: {
      highlight: 'No necesitas decidir más rápido. Necesitas entender mejor.',
      lede: 'Muchas familias llegan con la misma sensación: trabajan, cumplen, sueñan con avanzar, pero nadie les explica el camino completo.',
      footer: 'La claridad empieza cuando finanzas, vivienda y protección dejan de verse como piezas separadas.',
    },
    map: {
      center: 'Tu ruta antes de avanzar',
      nodes: [
        {
          title: 'Ordenar',
          body: 'Saber qué está listo y qué necesita atención.',
        },
        {
          title: 'Comprar',
          body: 'Preparar la decisión de vivienda con contexto local.',
        },
        {
          title: 'Proteger',
          body: 'Cuidar ingresos, familia y patrimonio en construcción.',
        },
      ],
    },
    trust: [
      { label: 'Comunidad', value: 'Familias latinas en Central Florida' },
      { label: 'Enfoque', value: 'Educación clara antes de vender' },
      { label: 'Ruta', value: 'Finanzas, vivienda y protección familiar' },
    ],
    about: {
      eyebrow: 'Sobre Carmigeli',
      title: 'Una guía para familias que quieren avanzar con más claridad.',
      body: 'Carmigeli conecta educación financiera, real estate y seguros porque en la vida de una familia esas decisiones se afectan entre sí. Comprar vivienda, organizar documentos o revisar protección no son conversaciones aisladas: forman parte del mismo camino. Verlas juntas te da más control sobre el conjunto, y evita pagar por respuestas sueltas que no se hablan entre sí.',
      quote: 'Mi trabajo no es empujarte a comprar ni a elegir rápido; es ayudarte a ver qué paso tiene sentido para tu etapa.',
      mediaId: 'advisor-conversation-v2',
      imageLabel: 'Conversación de guía humana',
      chapters: [
        {
          verb: 'Ordenar',
          title: 'Cuando el dinero se siente confuso.',
          body: 'La primera conversación pone sobre la mesa prioridades, documentos, compromisos y hábitos que conviene mirar antes de una decisión grande.',
        },
        {
          verb: 'Comprar',
          title: 'Cuando la casa deja de ser solo un sueño.',
          body: 'La vivienda se piensa con números, etapa familiar y realidad del mercado de Florida, no solo con ilusión o prisa.',
        },
        {
          verb: 'Proteger',
          title: 'Cuando avanzar también exige cuidar.',
          body: 'Cada paso cambia lo que vale la pena revisar: ingresos, familia, hogar, coberturas y continuidad patrimonial.',
        },
      ],
    },
    services: {
      eyebrow: 'Tres puertas, una misma ruta',
      title: 'Empieza por la decisión que más pesa hoy.',
      body: 'No tienes que resolverlo todo en una llamada. La evaluación ayuda a identificar si primero conviene ordenar tus finanzas, preparar una compra o revisar protección familiar. Como las tres puertas se trabajan en un mismo sitio, cada paso aprovecha lo que ya ordenaste: más control y menos costos duplicados.',
      paths: [
        {
          icon: 'finances',
          title: 'Orden financiero',
          body: 'Prioridades, documentos, compromisos y hábitos para entender qué tan preparada está tu etapa actual.',
          cta: 'Ordenar mi etapa',
        },
        {
          icon: 'home',
          title: 'Compra en Florida',
          body: 'Acompañamiento para mirar vivienda desde tus números, tus tiempos familiares y el mercado local.',
          cta: 'Preparar mi compra',
        },
        {
          icon: 'protection',
          title: 'Protección familiar',
          body: 'Orientación para revisar qué conviene cuidar según tu familia, tu hogar y tu etapa, sujeto a licencia y disponibilidad aplicable.',
          cta: 'Revisar mi protección',
        },
      ],
    },
    synergy: {
      center: 'Una misma asesora',
      ariaLabel:
        'Diagrama de sinergia: orden financiero, compra de vivienda y protección familiar conectados por una misma asesora.',
      nodes: [
        { verb: 'Ordenar', note: 'Entender tu etapa financiera.' },
        { verb: 'Comprar', note: 'Preparar vivienda con contexto local.' },
        { verb: 'Proteger', note: 'Cuidar lo que estás construyendo.' },
      ],
      links: [
        'Tu etapa financiera define qué compra tiene sentido.',
        'Tu compra cambia qué conviene proteger.',
        'Lo protegido sostiene lo que ya ordenaste.',
      ],
      caption:
        'Tres necesidades que se afectan entre sí, atendidas en un mismo sitio: una sola conversación que conoce tu cuadro completo, menos trámites repetidos y costos más razonables.',
    },
    storyRail: {
      eyebrow: 'Recorrido guiado',
      title: 'Una familia no avanza por departamentos.',
      body: 'El dinero, la casa y la protección se cruzan en la mesa familiar. Por eso la ruta empieza mirando el cuadro completo.',
      progressLabel: 'Etapa',
      scenes: [
        {
          icon: 'finances',
          mediaId: 'financial-clarity-v1',
          kicker: 'Ordenar',
          title: 'Primero ponemos nombre al desorden.',
          body: 'Ingresos, gastos, documentos, deudas y dudas se organizan para entender qué decisión puede esperar y cuál necesita atención ahora.',
          insightTitle: 'Claridad de etapa',
          insightBody: 'No se trata de juzgar tu punto de partida. Se trata de verlo con orden.',
          cta: 'Ordenar mi etapa',
          visualLabel: 'Documentos, mapa y luz cálida',
        },
        {
          icon: 'home',
          mediaId: 'real-estate-decision-v1',
          kicker: 'Comprar',
          title: 'Después miramos la vivienda con los pies en Florida.',
          body: 'La compra se conversa desde tus números, zonas, tiempos familiares, documentos y condiciones reales del mercado.',
          insightTitle: 'Criterio local',
          insightBody: 'Prepararte también es protegerte de decisiones tomadas por presión o emoción.',
          cta: 'Preparar mi compra',
          visualLabel: 'Llaves, líneas de casa y cristal',
        },
        {
          icon: 'protection',
          mediaId: 'family-protection-v1',
          kicker: 'Proteger',
          title: 'Luego revisamos qué necesita cuidado.',
          body: 'Cuando avanzas financieramente o te acercas a una vivienda, también cambia lo que conviene proteger para tu familia.',
          insightTitle: 'Continuidad familiar',
          insightBody: 'Proteger no es pensar en miedo; es cuidar lo que tanto cuesta construir.',
          cta: 'Revisar mi protección',
          visualLabel: 'Hogar, cobertura y calma',
        },
      ],
    },
    possibilities: {
      eyebrow: 'Posibilidades reales',
      title: 'Puedes llegar con una duda pequeña o con una decisión grande.',
      body: 'No necesitas tener todo listo. La evaluación existe para entender dónde estás, qué te preocupa y qué conversación conviene abrir primero.',
      items: [
        {
          icon: 'finances',
          mediaId: 'financial-guidance-v2',
          kicker: 'Todavía no estoy lista para comprar',
          title: 'Ordenar antes de moverte.',
          body: 'Revisamos tu etapa actual para separar lo urgente de lo importante y preparar una base más clara.',
          cta: 'Ordenar mi etapa',
          href: '/finanzas',
        },
        {
          icon: 'home',
          mediaId: 'home-planning-v2',
          kicker: 'Quiero comprar en Florida',
          title: 'Prepararte con contexto local.',
          body: 'Conectamos números, prioridades familiares y realidad del mercado para que la búsqueda no empiece a ciegas.',
          cta: 'Preparar mi compra',
          href: '/real-estate',
        },
        {
          icon: 'protection',
          mediaId: 'family-protection-conversation-v2',
          kicker: 'Quiero cuidar a mi familia',
          title: 'Proteger sin decidir a ciegas.',
          body: 'La conversación traduce coberturas, riesgos y límites para que entiendas qué podría tener sentido revisar según tu etapa.',
          cta: 'Revisar mi protección',
          href: '/seguros',
        },
        {
          icon: 'community',
          mediaId: 'contigo-plus-corridor-v1',
          kicker: 'Necesito seguimiento',
          title: 'Avanzar con comunidad y seguimiento.',
          body: 'Contigo Plus será la extensión educativa para familias que necesitan recursos, hábitos y acompañamiento por etapas.',
          cta: 'Conocer Contigo Plus',
          href: '/contigo-plus',
        },
      ],
    },
    method: {
      eyebrow: 'Método',
      title: 'Una conversación que baja la presión y sube la claridad.',
      body: 'El valor no está en ofrecer tres rubros. Está en ayudarte a ver cómo una decisión financiera afecta la vivienda, y cómo una vivienda cambia lo que conviene proteger.',
      steps: [
        {
          verb: 'Escuchar',
          title: 'Tu etapa actual',
          body: 'Entender qué te preocupa, qué estás intentando lograr y qué información falta para mirar el camino completo.',
        },
        {
          verb: 'Ordenar',
          title: 'Lo que pesa primero',
          body: 'Separar documentos, hábitos, dudas y prioridades para que la siguiente acción tenga sentido.',
        },
        {
          verb: 'Decidir',
          title: 'La ruta más lógica',
          body: 'Definir si ahora conviene ordenar, preparar una compra, revisar protección o continuar con seguimiento educativo.',
        },
        {
          verb: 'Proteger',
          title: 'Lo que estás construyendo',
          body: 'Mirar cómo cada avance cambia lo que conviene cuidar, siempre según situación, licencia y disponibilidad aplicable.',
        },
      ],
    },
    credentials: {
      eyebrow: 'Confianza visible',
      title: 'Autoridad clara, límites claros y cero promesas vacías.',
      body: 'La confianza se construye diciendo qué se puede acompañar, bajo qué marco se trabaja y cuándo una conversación requiere otro profesional.',
      items: [
        {
          title: 'Real Estate en Florida',
          body: 'Acompañamiento inmobiliario en Florida Central dentro del marco de LPT Realty.',
          slotLabel: 'Número de licencia por conectar',
        },
        {
          title: 'Seguros en Florida',
          body: 'Orientación sobre vida, salud y hogar según licencia, elegibilidad y disponibilidad aplicable.',
          slotLabel: 'Número de licencia por conectar',
        },
        {
          title: 'Orientación educativa',
          body: 'Educación financiera y planificación personal para entender opciones, no para prometer resultados.',
          slotLabel: 'Alcance regulatorio visible',
        },
      ],
      disclaimer: 'La orientación presentada en este sitio es educativa y depende de la situación individual. No sustituye asesoría legal, fiscal, hipotecaria, de inversión regulada ni servicios que requieran una licencia específica no indicada.',
    },
    contigo: {
      eyebrow: 'Comunidad en desarrollo',
      title: 'Contigo Plus será el espacio para sostener el avance.',
      body: 'Hay familias que no necesitan una sola conversación, sino un lugar donde seguir aprendiendo, ordenar hábitos y volver a conectar sus decisiones por etapas.',
      bullets: [
        'Evaluación de claridad como punto de entrada',
        'Recursos educativos y seguimiento por etapas',
        'Puente hacia vivienda y protección cuando tenga sentido',
      ],
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Preguntas que muchas familias se hacen antes de empezar.',
      items: [
        {
          question: '¿Por dónde empiezo si todavía no estoy lista para comprar?',
          answer: 'Por una evaluación de claridad. La primera conversación ayuda a ordenar tu etapa, mirar documentos, identificar prioridades y decidir si ahora conviene prepararte, esperar o revisar otra área.',
        },
        {
          question: '¿Puedo trabajar solo una de las áreas?',
          answer: 'Sí. Puedes llegar por finanzas, vivienda o seguros. La diferencia es que la conversación mira cómo esa decisión se conecta con las demás para evitar pasos aislados.',
        },
        {
          question: '¿La evaluación garantiza aprobación, cobertura o compra?',
          answer: 'No. La evaluación es educativa y de orientación. Cualquier aprobación, cobertura, elegibilidad o decisión final depende de tu situación, documentación, terceros involucrados y licencia aplicable.',
        },
      ],
    },
    agenda: {
      eyebrow: 'Agenda',
      title: 'Empieza con una evaluación de claridad.',
      body: 'La primera conversación no busca venderte una respuesta rápida. Busca entender tu etapa y señalar cuál puerta conviene abrir primero.',
      whatToExpect: [
        'Hablar de tu situación actual y la meta que más te preocupa.',
        'Identificar qué decisión necesita orden primero.',
        'Salir con una ruta inicial y límites claros, no con presión.',
      ],
      consent: 'Al solicitar una evaluación, deberás confirmar consentimiento para recibir comunicación relacionada con la cita y podrás detenerla en cualquier momento.',
      statusLabel: 'Integración',
      statusValue: 'Calendario pendiente de conectar',
    },
    footer: {
      tagline: 'Una guía para ordenar, comprar y proteger con más claridad.',
      legal: 'Información educativa para audiencias en Florida. Resultados, elegibilidad, coberturas y decisiones finales varían según situación individual, documentación, licencia aplicable y terceros involucrados.',
    },
  },
  en: {
    seoTitle: 'Carmigeli Guilarte | Finances, Home Decisions & Protection in Florida',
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
      title: 'Organize the path before your next home decision.',
      body: 'I help Latino and bilingual families in Central Florida understand their financial stage, prepare for a home decision with judgment, and protect what they are building in Spanish and English.',
      primaryCta: 'Schedule Clarity Evaluation',
      secondaryCta: 'See How It Connects',
      proof: ['LPT Realty', 'Insurance guidance as applicable', 'Spanish & English guidance'],
    },
    manifesto: {
      highlight: 'You do not need to decide faster. You need to understand better.',
      lede: 'Many families arrive with the same feeling: they work hard, want to move forward, and still have not been shown the full path.',
      footer: 'Clarity begins when finances, home decisions, and protection stop feeling like separate conversations.',
    },
    map: {
      center: 'Your path before moving forward',
      nodes: [
        {
          title: 'Organize',
          body: 'See what is ready and what needs attention.',
        },
        {
          title: 'Buy',
          body: 'Prepare a home decision with local context.',
        },
        {
          title: 'Protect',
          body: 'Care for income, family, and what you are building.',
        },
      ],
    },
    trust: [
      { label: 'Community', value: 'Latino families in Central Florida' },
      { label: 'Approach', value: 'Clear education before a sale' },
      { label: 'Path', value: 'Finances, home, and family protection' },
    ],
    about: {
      eyebrow: 'About Carmigeli',
      title: 'Guidance for families who want to move forward with more clarity.',
      body: 'Carmigeli connects financial education, real estate, and insurance because family decisions affect each other. Buying a home, organizing documents, or reviewing protection are not separate conversations; they are part of the same path. Seeing them together gives you more control over the whole, and avoids paying for scattered answers that never talk to each other.',
      quote: 'My work is not to push you to buy or choose quickly; it is to help you see which step makes sense for your stage.',
      mediaId: 'advisor-conversation-v2',
      imageLabel: 'Human guidance conversation',
      chapters: [
        {
          verb: 'Organize',
          title: 'When money feels confusing.',
          body: 'The first conversation puts priorities, documents, commitments, and habits on the table before a major decision.',
        },
        {
          verb: 'Buy',
          title: 'When the home is no longer just a dream.',
          body: 'A home decision is viewed through numbers, family stage, and the Florida market, not only hope or urgency.',
        },
        {
          verb: 'Protect',
          title: 'When progress also needs care.',
          body: 'Each step changes what is worth reviewing: income, family, home, coverage, and long-term continuity.',
        },
      ],
    },
    services: {
      eyebrow: 'Three doors, one connected path',
      title: 'Start with the decision that feels heaviest today.',
      body: 'You do not have to solve everything in one call. The evaluation helps identify whether your first step is organizing finances, preparing for a home purchase, or reviewing family protection. Because the three doors are worked in one place, each step builds on what you already organized: more control and fewer duplicated costs.',
      paths: [
        {
          icon: 'finances',
          title: 'Financial Order',
          body: 'Priorities, documents, commitments, and habits that show how prepared your current stage may be.',
          cta: 'Organize My Stage',
        },
        {
          icon: 'home',
          title: 'Buying in Florida',
          body: 'Support for looking at a home decision through your numbers, family timing, and the local market.',
          cta: 'Prepare My Purchase',
        },
        {
          icon: 'protection',
          title: 'Family Protection',
          body: 'Guidance for reviewing what may need care according to your family, home, and stage, subject to applicable license and availability.',
          cta: 'Review Protection',
        },
      ],
    },
    synergy: {
      center: 'One advisor',
      ariaLabel:
        'Synergy diagram: financial order, home buying, and family protection connected through one advisor.',
      nodes: [
        { verb: 'Organize', note: 'Understand your financial stage.' },
        { verb: 'Buy', note: 'Prepare a home decision with local context.' },
        { verb: 'Protect', note: 'Care for what you are building.' },
      ],
      links: [
        'Your financial stage defines which purchase makes sense.',
        'Your purchase changes what needs protection.',
        'What is protected sustains what you already organized.',
      ],
      caption:
        'Three needs that affect each other, looked after in one place: one conversation that knows your full picture, fewer repeated steps, and more reasonable costs.',
    },
    storyRail: {
      eyebrow: 'Guided Path',
      title: 'A family does not move forward in departments.',
      body: 'Money, home, and protection meet at the same family table. That is why the path starts by looking at the full picture.',
      progressLabel: 'Stage',
      scenes: [
        {
          icon: 'finances',
          mediaId: 'financial-clarity-v1',
          kicker: 'Organize',
          title: 'First, we name the noise.',
          body: 'Income, expenses, documents, debts, and questions are organized so you can see what can wait and what needs attention now.',
          insightTitle: 'Stage clarity',
          insightBody: 'This is not about judging where you are. It is about seeing it with order.',
          cta: 'Organize My Stage',
          visualLabel: 'Documents, map, and warm light',
        },
        {
          icon: 'home',
          mediaId: 'real-estate-decision-v1',
          kicker: 'Buy',
          title: 'Then we look at housing with both feet in Florida.',
          body: 'A purchase is discussed through your numbers, areas, family timing, documents, and real market conditions.',
          insightTitle: 'Local judgment',
          insightBody: 'Preparation also protects you from decisions made under pressure or emotion.',
          cta: 'Prepare My Purchase',
          visualLabel: 'Keys, home lines, and glass',
        },
        {
          icon: 'protection',
          mediaId: 'family-protection-v1',
          kicker: 'Protect',
          title: 'Then we review what needs care.',
          body: 'When you move forward financially or get closer to a home, what may need protection for your family can change too.',
          insightTitle: 'Family continuity',
          insightBody: 'Protection is not about fear; it is about caring for what takes effort to build.',
          cta: 'Review Protection',
          visualLabel: 'Home, coverage, and calm',
        },
      ],
    },
    possibilities: {
      eyebrow: 'Real Possibilities',
      title: 'You may arrive with a small question or a major decision.',
      body: 'You do not need to have everything ready. The evaluation exists to understand where you are, what worries you, and which conversation should open first.',
      items: [
        {
          icon: 'finances',
          mediaId: 'financial-guidance-v2',
          kicker: 'I am not ready to buy yet',
          title: 'Organize before you move.',
          body: 'We review your current stage to separate what is urgent from what matters and prepare a clearer base.',
          cta: 'Organize My Stage',
          href: '/finanzas',
        },
        {
          icon: 'home',
          mediaId: 'home-planning-v2',
          kicker: 'I want to buy in Florida',
          title: 'Prepare with local context.',
          body: 'We connect numbers, family priorities, and market reality so the search does not start blindly.',
          cta: 'Prepare My Purchase',
          href: '/real-estate',
        },
        {
          icon: 'protection',
          mediaId: 'family-protection-conversation-v2',
          kicker: 'I want to care for my family',
          title: 'Protect without guessing.',
          body: 'The conversation translates coverage, risk, and limits so you understand what may make sense to review at your stage.',
          cta: 'Review Protection',
          href: '/seguros',
        },
        {
          icon: 'community',
          mediaId: 'contigo-plus-corridor-v1',
          kicker: 'I need follow-through',
          title: 'Move forward with community and follow-through.',
          body: 'Contigo Plus will be the educational extension for families that need resources, habits, and guidance by stage.',
          cta: 'Explore Contigo Plus',
          href: '/contigo-plus',
        },
      ],
    },
    method: {
      eyebrow: 'Method',
      title: 'A conversation that lowers pressure and raises clarity.',
      body: 'The value is not offering three service categories. It is helping you see how a financial decision affects a home decision, and how a home decision changes what may need protection.',
      steps: [
        {
          verb: 'Listen',
          title: 'Your current stage',
          body: 'Understand what worries you, what you are trying to accomplish, and what information is missing from the full picture.',
        },
        {
          verb: 'Organize',
          title: 'What weighs first',
          body: 'Separate documents, habits, questions, and priorities so the next action makes sense.',
        },
        {
          verb: 'Decide',
          title: 'The most logical route',
          body: 'Decide whether it makes sense to organize, prepare for a purchase, review protection, or continue with educational follow-through.',
        },
        {
          verb: 'Protect',
          title: 'What you are building',
          body: 'Review how each step changes what may need care, always according to situation, license, and applicable availability.',
        },
      ],
    },
    credentials: {
      eyebrow: 'Visible Trust',
      title: 'Clear authority, clear limits, and no empty promises.',
      body: 'Trust is built by saying what can be guided, which framework applies, and when a conversation needs another professional.',
      items: [
        {
          title: 'Florida Real Estate',
          body: 'Real estate support in Central Florida within the LPT Realty framework.',
          slotLabel: 'License number slot pending',
        },
        {
          title: 'Florida Insurance',
          body: 'Guidance around life, health, and home according to applicable license, eligibility, and availability.',
          slotLabel: 'License number slot pending',
        },
        {
          title: 'Educational Guidance',
          body: 'Financial education and personal planning support to understand options, not to promise outcomes.',
          slotLabel: 'Regulatory scope visible',
        },
      ],
      disclaimer: 'The guidance presented on this site is educational and depends on the individual situation. It does not replace legal, tax, mortgage, regulated investment, or other services that require a specific license not listed.',
    },
    contigo: {
      eyebrow: 'Community in development',
      title: 'Contigo Plus will be the space to sustain progress.',
      body: 'Some families do not need one conversation only. They need a place to keep learning, organize habits, and reconnect decisions by stage.',
      bullets: [
        'Clarity evaluation as the entry point',
        'Educational resources and follow-through by stage',
        'Bridge toward housing and protection when it makes sense',
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions many families ask before starting.',
      items: [
        {
          question: 'Where do I start if I am not ready to buy yet?',
          answer: 'Start with a clarity evaluation. The first conversation helps organize your stage, review documents, identify priorities, and decide whether it makes sense to prepare, wait, or review another area.',
        },
        {
          question: 'Can I work on only one area?',
          answer: 'Yes. You can arrive through finances, housing, or insurance. The difference is that the conversation looks at how that decision connects with the others so you do not move in isolated steps.',
        },
        {
          question: 'Does the evaluation guarantee approval, coverage, or a purchase?',
          answer: 'No. The evaluation is educational guidance. Any approval, coverage, eligibility, or final decision depends on your situation, documentation, third parties involved, and applicable license.',
        },
      ],
    },
    agenda: {
      eyebrow: 'Schedule',
      title: 'Start with a clarity evaluation.',
      body: 'The first conversation is not meant to sell you a quick answer. It is meant to understand your stage and identify which door should open first.',
      whatToExpect: [
        'Talk about your current situation and the goal that concerns you most.',
        'Identify which decision needs order first.',
        'Leave with an initial route and clear limits, not pressure.',
      ],
      consent: 'When requesting an evaluation, the contact will need to confirm consent to receive appointment-related communication and may stop it at any time.',
      statusLabel: 'Integration',
      statusValue: 'Calendar pending connection',
    },
    footer: {
      tagline: 'Guidance to organize, buy, and protect with more clarity.',
      legal: 'Educational information for Florida audiences. Results, eligibility, coverage, and final decisions vary according to individual situation, documentation, applicable license, and third parties involved.',
    },
  },
};
