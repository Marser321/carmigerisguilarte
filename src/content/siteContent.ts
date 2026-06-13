import type { Locale } from './homeContent';

export type RouteId = 'home' | 'finanzas' | 'realEstate' | 'seguros' | 'contigoPlus';

export interface SiteRoute {
  id: RouteId;
  path: string;
  label: Record<Locale, string>;
  ariaLabel: Record<Locale, string>;
}

export interface PageSection {
  eyebrow: string;
  title: string;
  body: string;
  items: string[];
}

export interface PathDiagramContent {
  steps: Array<{
    label: string;
    caption: string;
  }>;
  note: string;
}

export interface PageContent {
  seoTitle: string;
  eyebrow: string;
  title: string;
  body: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: string;
  highlights: Array<{
    label: string;
    value: string;
  }>;
  visual: {
    label: string;
    title: string;
    body: string;
  };
  pathDiagram?: PathDiagramContent;
  sections: PageSection[];
  disclaimer?: string;
}

export const siteRoutes: SiteRoute[] = [
  {
    id: 'home',
    path: '/',
    label: {
      es: 'Inicio',
      en: 'Home',
    },
    ariaLabel: {
      es: 'Ir al inicio',
      en: 'Go to home',
    },
  },
  {
    id: 'finanzas',
    path: '/finanzas',
    label: {
      es: 'Finanzas',
      en: 'Finances',
    },
    ariaLabel: {
      es: 'Ver claridad financiera',
      en: 'View financial clarity',
    },
  },
  {
    id: 'realEstate',
    path: '/real-estate',
    label: {
      es: 'Real Estate',
      en: 'Real Estate',
    },
    ariaLabel: {
      es: 'Ver decisión inmobiliaria',
      en: 'View real estate decisions',
    },
  },
  {
    id: 'seguros',
    path: '/seguros',
    label: {
      es: 'Seguros',
      en: 'Insurance',
    },
    ariaLabel: {
      es: 'Ver protección patrimonial',
      en: 'View family protection',
    },
  },
  {
    id: 'contigoPlus',
    path: '/contigo-plus',
    label: {
      es: 'Contigo Plus',
      en: 'Contigo Plus',
    },
    ariaLabel: {
      es: 'Ver Contigo Plus',
      en: 'View Contigo Plus',
    },
  },
];

export const pageContent: Record<Locale, Record<RouteId, PageContent>> = {
  es: {
    home: {
      seoTitle: 'Carmigeli Guilarte | Finanzas, vivienda y protección en Florida',
      eyebrow: 'Carmigeli Guilarte | Florida Central',
      title: 'Una ruta clara para ordenar, comprar y proteger.',
      body: 'Primero claridad, luego decisión: guía para familias latinas que quieren entender su etapa financiera, prepararse para comprar vivienda en Florida y cuidar lo que están construyendo.',
      primaryCta: 'Agendar evaluación de claridad',
      secondaryCta: 'Ver cómo se conecta todo',
      secondaryHref: '#sobre-carmigeli',
      highlights: [
        { label: 'Idioma', value: 'Español e inglés para familias latinas' },
        { label: 'Territorio', value: 'Orlando, Kissimmee y Florida Central' },
        { label: 'Enfoque', value: 'Finanzas, vivienda y protección conectadas' },
      ],
      visual: {
        label: 'Ruta de confianza',
        title: 'Primero claridad, luego decisión',
        body: 'La primera conversación identifica qué puerta conviene abrir antes de avanzar.',
      },
      sections: [
        {
          eyebrow: 'Ruta integrada',
          title: 'Tres puertas, una misma conversación familiar.',
          body: 'La home no separa servicios por catálogo. Ayuda a entender cómo finanzas, vivienda y protección se afectan entre sí antes de abrir la puerta correcta.',
          items: [
            'Inicio para mirar tu etapa sin presión.',
            'Rutas internas para profundizar según la decisión que más pesa.',
            'Agenda compartida para empezar con una evaluación de claridad.',
          ],
        },
      ],
    },
    finanzas: {
      seoTitle: 'Orden financiero para familias en Florida | Carmigeli Guilarte',
      eyebrow: 'Orden financiero',
      title: 'Antes de comprar o proteger, conviene ordenar la etapa actual.',
      body: 'Una evaluación de claridad ayuda a bajar el ruido financiero, revisar documentos y separar lo urgente de lo importante antes de decisiones grandes.',
      pathDiagram: {
        steps: [
          { label: 'Etapa actual', caption: 'Dónde estás hoy' },
          { label: 'Orden', caption: 'Prioridades y documentos claros' },
          { label: 'Preparación', caption: 'Lista para decidir sin prisa' },
        ],
        note: 'Ordenar primero hace más simple todo lo que sigue.',
      },
      primaryCta: 'Agendar evaluación de claridad',
      secondaryCta: 'Ver proceso',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'Primero', value: 'Entender tu etapa' },
        { label: 'Luego', value: 'Ordenar prioridades' },
        { label: 'Siempre', value: 'Sin presión ni promesas absolutas' },
      ],
      visual: {
        label: 'Puerta de orden',
        title: 'Documentos, prioridades y margen real',
        body: 'La conversación traduce dudas financieras en próximos pasos comprensibles.',
      },
      sections: [
        {
          eyebrow: 'Qué se revisa',
          title: 'El desorden financiero no se corrige a ciegas.',
          body: 'Miramos ingresos, compromisos, documentos y hábitos para entender qué puede sostener una decisión mayor.',
          items: [
            'Ingresos, gastos y compromisos mensuales.',
            'Documentos que pueden influir en una compra o protección.',
            'Hábitos y prioridades que ayudan a sostener progreso.',
          ],
        },
        {
          eyebrow: 'Proceso',
          title: 'De la preocupación a una primera ruta.',
          body: 'La evaluación convierte la conversación en prioridades claras, sin vender soluciones automáticas.',
          items: [
            'Escuchar la meta y los frenos que hoy pesan.',
            'Ordenar prioridades por impacto y urgencia.',
            'Definir un siguiente paso realista para tu etapa.',
          ],
        },
        {
          eyebrow: 'Alcance',
          title: 'Educación y planificación personal.',
          body: 'La orientación es educativa y de planificación personal. Si surge un tema regulado, se delimita o se deriva con transparencia.',
          items: [
            'Lenguaje simple para entender opciones.',
            'Sin prometer resultados, aprobaciones ni elegibilidad.',
            'Puente hacia vivienda, seguros o seguimiento cuando tenga sentido.',
          ],
        },
      ],
      disclaimer:
        'Esta ruta ofrece educación financiera y planificación personal. No sustituye asesoría legal, fiscal, hipotecaria, de inversión regulada ni servicios sujetos a una licencia específica no indicada.',
    },
    realEstate: {
      seoTitle: 'Comprar vivienda en Florida | Carmigeli Guilarte',
      eyebrow: 'Compra en Florida',
      title: 'Comprar vivienda en Florida requiere preparación, no impulso.',
      body: 'Acompañamiento para familias que quieren mirar zonas, documentos, tiempos y números con criterio antes de avanzar en el mercado de Florida Central.',
      pathDiagram: {
        steps: [
          { label: 'Preparación', caption: 'Números y etapa familiar' },
          { label: 'Búsqueda', caption: 'Zonas y opciones con criterio' },
          { label: 'Compra acompañada', caption: 'Decisión entendida, no empujada' },
        ],
        note: 'Lo que ordenaste en finanzas trabaja a tu favor aquí.',
      },
      primaryCta: 'Preparar mi compra',
      secondaryCta: 'Ver credenciales',
      secondaryHref: '#credenciales',
      highlights: [
        { label: 'Marco', value: 'LPT Realty' },
        { label: 'Zona', value: 'Florida Central' },
        { label: 'Foco', value: 'Preparación antes de decisión' },
      ],
      visual: {
        label: 'Puerta de vivienda',
        title: 'Números, zona y momento familiar',
        body: 'La compra se piensa conectando etapa financiera, contexto local y expectativas reales.',
      },
      sections: [
        {
          eyebrow: 'Preparación',
          title: 'Antes de buscar casa, entiende qué puede sostener tu familia.',
          body: 'Prepararse reduce improvisación y ayuda a conversar mejor con las personas involucradas en el proceso.',
          items: [
            'Clarificar prioridades familiares, zona y rango esperado.',
            'Identificar documentos y conversaciones que podrían ser necesarias.',
            'Alinear expectativas con el mercado de Florida Central.',
          ],
        },
        {
          eyebrow: 'Proceso',
          title: 'Una compra se acompaña por etapas.',
          body: 'El acompañamiento organiza el camino para que la decisión no dependa solo de emoción o prisa.',
          items: [
            'Lectura inicial de necesidades, tiempos y zonas.',
            'Coordinación con profesionales aplicables cuando corresponda.',
            'Seguimiento para entender opciones y próximos pasos.',
          ],
        },
        {
          eyebrow: 'Confianza',
          title: 'Marco profesional y alcance visible.',
          body: 'La experiencia se presenta con afiliación, alcance y espacios listos para conectar información verificable cuando esté disponible.',
          items: [
            'Acompañamiento inmobiliario en Florida Central dentro de LPT Realty.',
            'Espacios preparados para conectar licencia y enlaces oficiales.',
            'Disclosures y elegibilidad tratados con transparencia.',
          ],
        },
      ],
      disclaimer:
        'La información de esta página es educativa y depende de situación individual, documentación, mercado, terceros involucrados y normativa aplicable. No se garantizan resultados ni aprobaciones.',
    },
    seguros: {
      seoTitle: 'Seguros y protección familiar en Florida | Carmigeli Guilarte',
      eyebrow: 'Protección familiar',
      title: 'Lo que tu familia construye merece una revisión serena.',
      body: 'La ruta de seguros ayuda a conversar sobre vida, salud, hogar y continuidad patrimonial sin miedo ni presión, según licencia, elegibilidad y disponibilidad aplicable.',
      pathDiagram: {
        steps: [
          { label: 'Lo construido', caption: 'Ingresos, casa, familia' },
          { label: 'Revisión', caption: 'Qué cubre y qué falta' },
          { label: 'Protección ajustada', caption: 'Cobertura según tu etapa real' },
        ],
        note: 'Proteger cierra el círculo de lo que ordenaste y compraste.',
      },
      primaryCta: 'Revisar mi protección',
      secondaryCta: 'Ver alcance',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'Áreas', value: 'Vida, salud y hogar' },
        { label: 'Marco', value: 'Según licencia aplicable' },
        { label: 'Objetivo', value: 'Cuidar continuidad familiar' },
      ],
      visual: {
        label: 'Puerta de protección',
        title: 'Familia, cobertura y continuidad',
        body: 'La revisión mira qué podría cambiar cuando avanzan tus finanzas o una decisión de vivienda.',
      },
      sections: [
        {
          eyebrow: 'Protección',
          title: 'No se trata solo de comprar cobertura; se trata de entender qué cuidar.',
          body: 'La conversación parte de tu etapa familiar, ingresos, obligaciones y decisiones que podrían cambiar tu necesidad de protección.',
          items: [
            'Vida para conversar sobre ingresos y dependientes.',
            'Salud para entender opciones disponibles según etapa.',
            'Hogar para revisar riesgos asociados a vivienda.',
          ],
        },
        {
          eyebrow: 'Proceso',
          title: 'Revisar antes de elegir.',
          body: 'El objetivo es comprender necesidades, comparar alcance y evitar decisiones que no encajen con la etapa actual.',
          items: [
            'Evaluación de prioridades familiares.',
            'Lectura de coberturas actuales si existen.',
            'Explicación de opciones con lenguaje claro.',
          ],
        },
        {
          eyebrow: 'Alcance',
          title: 'Licencia, elegibilidad y límites visibles.',
          body: 'Los productos y recomendaciones dependen de licencia, elegibilidad, aseguradoras y disponibilidad aplicable.',
          items: [
            'Espacio preparado para número de licencia de seguros en Florida.',
            'Aviso claro sobre variaciones por situación individual.',
            'Delimitación o derivación cuando aplique otro profesional.',
          ],
        },
      ],
      disclaimer:
        'La disponibilidad de coberturas depende de elegibilidad, aseguradoras, documentación y regulaciones aplicables. No se garantizan resultados, aprobaciones ni disponibilidad de productos.',
    },
    contigoPlus: {
      seoTitle: 'Contigo Plus | Comunidad educativa y acompañamiento',
      eyebrow: 'Comunidad educativa',
      title: 'Contigo Plus será el espacio para avanzar acompañados.',
      body: 'Una ruta futura de comunidad, recursos y seguimiento para familias que necesitan sostener claridad financiera antes, durante y después de decisiones importantes.',
      primaryCta: 'Agendar evaluación de claridad',
      secondaryCta: 'Ver para quién es',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'Formato', value: 'Comunidad y recursos' },
        { label: 'Rol', value: 'Educación y seguimiento' },
        { label: 'Estado', value: 'Ruta en desarrollo' },
      ],
      visual: {
        label: 'Contigo Plus',
        title: 'Comunidad, recursos y continuidad',
        body: 'La guía personal abre la ruta; la comunidad ayuda a sostener el avance por etapas.',
      },
      sections: [
        {
          eyebrow: 'Qué es',
          title: 'Un espacio para aprender, ordenar y volver a mirar el camino.',
          body: 'Contigo Plus se plantea como una comunidad educativa con materiales, checkpoints y acompañamiento de seguimiento.',
          items: [
            'Evaluación de claridad como punto de entrada.',
            'Recursos para fortalecer decisiones financieras cotidianas.',
            'Puente hacia vivienda y protección cuando tenga sentido.',
          ],
        },
        {
          eyebrow: 'Para quién',
          title: 'Para familias que quieren avanzar sin atajos.',
          body: 'La comunidad se diseñará para quienes quieren entender su situación, sostener hábitos y volver a revisar decisiones importantes con guía.',
          items: [
            'Familias que necesitan ordenar prioridades.',
            'Personas que quieren prepararse para decisiones grandes.',
            'Usuarios bilingües que valoran explicaciones claras.',
          ],
        },
        {
          eyebrow: 'Compliance',
          title: 'Educación primero, límites claros siempre.',
          body: 'El programa no debe confundirse con servicios regulados ni con promesas de resultados. Su función será educativa y de seguimiento.',
          items: [
            'No sustituye asesorías legales, fiscales o hipotecarias.',
            'No promete aprobaciones ni resultados absolutos.',
            'Los términos finales se definirán antes de lanzamiento comercial.',
          ],
        },
      ],
      disclaimer:
        'Contigo Plus se presenta como plataforma de educación financiera y acompañamiento patrimonial. No sustituye servicios legales, fiscales, hipotecarios, de inversión regulada o servicios que requieran una licencia específica no indicada.',
    },
  },
  en: {
    home: {
      seoTitle: 'Carmigeli Guilarte | Finances, Home Decisions & Protection in Florida',
      eyebrow: 'Carmigeli Guilarte | Central Florida',
      title: 'A clear path to organize, buy, and protect.',
      body: 'Clarity first, decision second: guidance for Latino and bilingual families who want to understand their financial stage, prepare for a home decision in Florida, and care for what they are building.',
      primaryCta: 'Schedule Clarity Evaluation',
      secondaryCta: 'See How It Connects',
      secondaryHref: '#sobre-carmigeli',
      highlights: [
        { label: 'Language', value: 'Spanish and English for Latino families' },
        { label: 'Area', value: 'Orlando, Kissimmee & Central Florida' },
        { label: 'Focus', value: 'Connected finances, housing, and protection' },
      ],
      visual: {
        label: 'Trust Path',
        title: 'Clarity first, decision second',
        body: 'The first conversation identifies which door should open before moving forward.',
      },
      sections: [
        {
          eyebrow: 'Integrated path',
          title: 'Three doors, one family conversation.',
          body: 'The home page does not separate services into a catalog. It helps visitors understand how finances, housing, and protection affect each other before opening the right door.',
          items: [
            'A starting point to look at your stage without pressure.',
            'Internal routes that go deeper into the decision that matters most.',
            'One shared scheduling path to begin with a clarity evaluation.',
          ],
        },
      ],
    },
    finanzas: {
      seoTitle: 'Financial Order for Families in Florida | Carmigeli Guilarte',
      eyebrow: 'Financial order',
      title: 'Before buying or protecting, organize the stage you are in.',
      body: 'A clarity evaluation helps lower financial noise, review documents, and separate what is urgent from what matters before larger decisions.',
      pathDiagram: {
        steps: [
          { label: 'Current stage', caption: 'Where you are today' },
          { label: 'Order', caption: 'Clear priorities and documents' },
          { label: 'Readiness', caption: 'Ready to decide without rush' },
        ],
        note: 'Organizing first makes everything that follows simpler.',
      },
      primaryCta: 'Schedule Clarity Evaluation',
      secondaryCta: 'View Process',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'First', value: 'Understand your stage' },
        { label: 'Then', value: 'Organize priorities' },
        { label: 'Always', value: 'No pressure or absolute promises' },
      ],
      visual: {
        label: 'Order Door',
        title: 'Documents, priorities, and real margin',
        body: 'The conversation turns financial questions into next steps that are easier to understand.',
      },
      sections: [
        {
          eyebrow: 'What We Review',
          title: 'Financial confusion is not solved blindly.',
          body: 'We look at income, commitments, documents, and habits to understand what can support a larger decision.',
          items: [
            'Income, expenses, and monthly commitments.',
            'Documents that may influence a purchase or protection review.',
            'Habits and priorities that help sustain progress.',
          ],
        },
        {
          eyebrow: 'Process',
          title: 'From concern to a first route.',
          body: 'The evaluation turns the conversation into clear priorities without selling automatic solutions.',
          items: [
            'Listen to the goal and the blockers that feel heavy now.',
            'Organize priorities by impact and urgency.',
            'Define a realistic next step for your current stage.',
          ],
        },
        {
          eyebrow: 'Scope',
          title: 'Education and personal planning support.',
          body: 'The guidance is educational and personal planning oriented. If a regulated topic appears, it is scoped or referred with transparency.',
          items: [
            'Simple language to understand options.',
            'No promises of outcomes, approvals, or eligibility.',
            'Bridge toward housing, insurance, or follow-through when it makes sense.',
          ],
        },
      ],
      disclaimer:
        'This path offers financial education and personal planning support. It does not replace legal, tax, mortgage, regulated investment, or services requiring a specific license not listed.',
    },
    realEstate: {
      seoTitle: 'Buying a Home in Florida | Carmigeli Guilarte',
      eyebrow: 'Buying in Florida',
      title: 'Buying a home in Florida takes preparation, not impulse.',
      body: 'Guidance for families who want to look at areas, documents, timing, and numbers with judgment before moving through the Central Florida market.',
      pathDiagram: {
        steps: [
          { label: 'Preparation', caption: 'Numbers and family stage' },
          { label: 'Search', caption: 'Areas and options with judgment' },
          { label: 'Guided purchase', caption: 'A decision you understand' },
        ],
        note: 'What you organized in finances works in your favor here.',
      },
      primaryCta: 'Prepare My Purchase',
      secondaryCta: 'View Credentials',
      secondaryHref: '#credenciales',
      highlights: [
        { label: 'Framework', value: 'LPT Realty' },
        { label: 'Area', value: 'Central Florida' },
        { label: 'Focus', value: 'Preparation before decision' },
      ],
      visual: {
        label: 'Home Door',
        title: 'Numbers, area, and family timing',
        body: 'A purchase is considered by connecting financial stage, local context, and realistic expectations.',
      },
      sections: [
        {
          eyebrow: 'Preparation',
          title: 'Before searching, understand what your family can sustain.',
          body: 'Preparation reduces improvisation and helps you have better conversations with the people involved in the process.',
          items: [
            'Clarify family priorities, area, and expected range.',
            'Identify documents and conversations that could be needed.',
            'Align expectations with the Central Florida market.',
          ],
        },
        {
          eyebrow: 'Process',
          title: 'A purchase is guided by stages.',
          body: 'The guidance organizes the path so the decision does not depend only on emotion or urgency.',
          items: [
            'Initial reading of needs, timing, and areas.',
            'Coordination with applicable professionals when relevant.',
            'Follow-up to understand options and next steps.',
          ],
        },
        {
          eyebrow: 'Trust',
          title: 'Professional framework and visible scope.',
          body: 'The experience presents affiliation, scope, and spaces ready to connect verifiable information when available.',
          items: [
            'Real estate guidance in Central Florida within LPT Realty.',
            'Prepared spaces for license information and official links.',
            'Disclosures, documentation, and eligibility discussed transparently.',
          ],
        },
      ],
      disclaimer:
        'The information on this page is educational and depends on individual situation, documentation, market conditions, third parties involved, and applicable rules. Results and approvals are not guaranteed.',
    },
    seguros: {
      seoTitle: 'Insurance & Family Protection in Florida | Carmigeli Guilarte',
      eyebrow: 'Family protection',
      title: 'What your family is building deserves a calm review.',
      body: 'The insurance path helps families discuss life, health, home, and continuity without fear or pressure, according to applicable license, eligibility, and availability.',
      pathDiagram: {
        steps: [
          { label: 'What you built', caption: 'Income, home, family' },
          { label: 'Review', caption: 'What is covered and what is missing' },
          { label: 'Adjusted protection', caption: 'Coverage that fits your real stage' },
        ],
        note: 'Protection closes the circle around what you organized and bought.',
      },
      primaryCta: 'Review Protection',
      secondaryCta: 'View Scope',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'Areas', value: 'Life, health, and home' },
        { label: 'Framework', value: 'As applicable by license' },
        { label: 'Goal', value: 'Care for family continuity' },
      ],
      visual: {
        label: 'Protection Door',
        title: 'Coverage, family, and continuity',
        body: 'The review looks at what may change when your finances or a home decision move forward.',
      },
      sections: [
        {
          eyebrow: 'Protection',
          title: 'It is not only about buying coverage; it is about understanding what to care for.',
          body: 'The conversation starts with your family stage, income, obligations, and decisions that could change your protection needs.',
          items: [
            'Life conversations around income and dependents.',
            'Health options according to stage and availability.',
            'Home protection for risks related to property.',
          ],
        },
        {
          eyebrow: 'Process',
          title: 'Review before choosing.',
          body: 'The goal is to understand needs, compare scope, and avoid choices that do not fit the current stage.',
          items: [
            'Evaluation of family priorities.',
            'Review of current coverage if it exists.',
            'Explanation of options in clear language.',
          ],
        },
        {
          eyebrow: 'Scope',
          title: 'License, eligibility, and limits remain visible.',
          body: 'Products and recommendations depend on license, eligibility, carriers, and applicable availability.',
          items: [
            'Prepared space for Florida insurance license number.',
            'Clear notice about variations by individual situation.',
            'Referral or scope limit when another professional is needed.',
          ],
        },
      ],
      disclaimer:
        'Coverage availability depends on eligibility, carriers, documentation, and applicable regulations. Results, approvals, and product availability are not guaranteed.',
    },
    contigoPlus: {
      seoTitle: 'Contigo Plus | Financial Education & Guidance',
      eyebrow: 'Educational community',
      title: 'Contigo Plus will be the space for guided progress.',
      body: 'A future community, resource, and follow-up path for families that need to sustain financial clarity before, during, and after important decisions.',
      primaryCta: 'Schedule Clarity Evaluation',
      secondaryCta: 'See Who It Helps',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'Format', value: 'Community and resources' },
        { label: 'Role', value: 'Education and follow-through' },
        { label: 'Status', value: 'Path in development' },
      ],
      visual: {
        label: 'Contigo Plus',
        title: 'Community, resources, and continuity',
        body: 'Personal guidance opens the path; community helps sustain progress by stage.',
      },
      sections: [
        {
          eyebrow: 'What It Is',
          title: 'A space to learn, organize, and return to the path.',
          body: 'Contigo Plus is planned as an educational community with materials, checkpoints, and follow-through guidance.',
          items: [
            'Clarity evaluation as the entry point.',
            'Resources to strengthen everyday financial decisions.',
            'Bridge toward housing and protection when it makes sense.',
          ],
        },
        {
          eyebrow: 'Who It Helps',
          title: 'For families that want progress without shortcuts.',
          body: 'The community will be designed for those who want to understand their situation, sustain habits, and revisit important decisions with guidance.',
          items: [
            'Families that need to organize priorities.',
            'People preparing for larger decisions.',
            'Bilingual users who value clear explanations.',
          ],
        },
        {
          eyebrow: 'Compliance',
          title: 'Education first, clear limits always.',
          body: 'The program should not be confused with regulated services or promises of results. Its function will be educational and follow-through oriented.',
          items: [
            'Does not replace legal, tax, or mortgage services.',
            'Does not promise approvals or absolute outcomes.',
            'Final terms will be defined before commercial launch.',
          ],
        },
      ],
      disclaimer:
        'Contigo Plus is presented as a financial education and wealth guidance platform. It does not replace legal, tax, mortgage, regulated investment, or services requiring a specific license not listed.',
    },
  },
};

export function getRouteIdFromPath(pathname: string): RouteId {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  return siteRoutes.find((route) => route.path === normalizedPath)?.id ?? 'home';
}

export function getRoutePath(routeId: RouteId): string {
  return siteRoutes.find((route) => route.id === routeId)?.path ?? '/';
}
