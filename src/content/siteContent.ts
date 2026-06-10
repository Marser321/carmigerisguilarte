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
      seoTitle: 'Carmigeli Guilarte | Guía financiera, vivienda y protección',
      eyebrow: 'Carmigeli Guilarte | Florida Central',
      title: 'Una guía para decisiones financieras, vivienda y protección familiar.',
      body: 'La página principal presenta el mapa de confianza. Cada camino tiene su propia página para explicar alcance, proceso y próximo paso sin saturar la experiencia.',
      primaryCta: 'Agenda tu evaluación',
      secondaryCta: 'Explorar caminos',
      secondaryHref: '#servicios',
      highlights: [
        { label: 'Idioma', value: 'Español e inglés' },
        { label: 'Territorio', value: 'Orlando, Kissimmee y Florida Central' },
        { label: 'Enfoque', value: 'Educación, vivienda y protección' },
      ],
      visual: {
        label: 'Portal de marca',
        title: 'Comprender antes de decidir',
        body: 'La home actúa como vestíbulo editorial: muestra autoridad, explica las rutas y lleva a la evaluación.',
      },
      sections: [
        {
          eyebrow: 'Arquitectura',
          title: 'Un sitio, cinco puertas claras.',
          body: 'La marca personal queda como paraguas principal. Finanzas, Real Estate, Seguros y Contigo Plus viven como rutas independientes.',
          items: [
            'Inicio para orientar y generar confianza.',
            'Páginas internas para explicar cada servicio sin mezclar objetivos.',
            'Agenda compartida para mantener una conversión simple.',
          ],
        },
      ],
    },
    finanzas: {
      seoTitle: 'Claridad financiera | Carmigeli Guilarte',
      eyebrow: 'Claridad financiera',
      title: 'Ordena la etapa actual antes de tomar una decisión mayor.',
      body: 'Una evaluación de claridad ayuda a entender prioridades, documentos y hábitos que sostienen una ruta realista hacia vivienda y protección.',
      primaryCta: 'Agenda tu evaluación',
      secondaryCta: 'Ver metodo',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'Primero', value: 'Diagnóstico de etapa' },
        { label: 'Luego', value: 'Ruta de acción' },
        { label: 'Siempre', value: 'Sin presión ni promesas absolutas' },
      ],
      visual: {
        label: 'Ruta de claridad',
        title: 'Orden, criterio y siguiente paso',
        body: 'La conversación baja el ruido y separa lo urgente de lo importante.',
      },
      sections: [
        {
          eyebrow: 'Qué se revisa',
          title: 'No todo se resuelve en el mismo orden.',
          body: 'El objetivo es mirar la situación completa con calma y convertirla en prioridades accionables.',
          items: [
            'Ingresos, compromisos mensuales y margen de maniobra.',
            'Documentos que conviene organizar antes de una decisión de vivienda.',
            'Hábitos y checkpoints para sostener progreso medible.',
          ],
        },
        {
          eyebrow: 'Proceso',
          title: 'De la conversación a una ruta inicial.',
          body: 'La evaluación no simula soluciones automáticas. Traduce tu etapa en una lista clara de próximos pasos.',
          items: [
            'Escuchar la meta principal y los frenos percibidos.',
            'Ordenar prioridades por impacto y urgencia.',
            'Definir una acción inicial que no dependa de presión comercial.',
          ],
        },
        {
          eyebrow: 'Alcance',
          title: 'Educación y planificación personal.',
          body: 'El enfoque es educativo y de acompañamiento. Cualquier tema que requiera un profesional específico se delimita con transparencia.',
          items: [
            'Lenguaje simple para entender opciones.',
            'Orientación sin prometer resultados garantizados.',
            'Puente hacia vivienda, seguros o Contigo Plus cuando tenga sentido.',
          ],
        },
      ],
      disclaimer:
        'Esta ruta ofrece educación financiera y apoyo de planificación personal. No sustituye asesoría legal, fiscal, hipotecaria ni servicios sujetos a licencias específicas.',
    },
    realEstate: {
      seoTitle: 'Real Estate en Florida | Carmigeli Guilarte',
      eyebrow: 'Decision inmobiliaria',
      title: 'Comprar vivienda en Florida requiere contexto, calma y preparación.',
      body: 'La página de Real Estate concentra el acompañamiento para entender el proceso, preparar documentos y tomar decisiones con criterio local.',
      primaryCta: 'Preparar mi ruta',
      secondaryCta: 'Ver credenciales',
      secondaryHref: '#credenciales',
      highlights: [
        { label: 'Marco', value: 'LPT Realty' },
        { label: 'Zona', value: 'Florida Central' },
        { label: 'Foco', value: 'Comprender antes de decidir' },
      ],
      visual: {
        label: 'Mapa de vivienda',
        title: 'Mercado, documentos y momento familiar',
        body: 'La compra se mira conectando números, etapa de vida y realidad del mercado.',
      },
      sections: [
        {
          eyebrow: 'Preparación',
          title: 'Antes de buscar casa, entiende tu punto de partida.',
          body: 'La preparación reduce improvisación y ayuda a conversar mejor con los actores involucrados.',
          items: [
            'Clarificar rango, prioridades y condiciones familiares.',
            'Identificar documentos y conversaciones necesarias.',
            'Alinear expectativas con el mercado de Florida Central.',
          ],
        },
        {
          eyebrow: 'Proceso',
          title: 'Una ruta para avanzar con criterio.',
          body: 'El acompañamiento organiza etapas para que la decisión no dependa solo de emoción o prisa.',
          items: [
            'Lectura inicial de necesidades y zonas.',
            'Coordinación con profesionales aplicables cuando corresponda.',
            'Seguimiento hasta entender opciones y próximos pasos.',
          ],
        },
        {
          eyebrow: 'Confianza',
          title: 'Credenciales visibles desde el inicio.',
          body: 'La experiencia se presenta con afiliación, alcance y espacios listos para números verificables.',
          items: [
            'Agente de Real Estate en Florida con LPT Realty.',
            'Slots preparados para número de licencia y enlace oficial.',
            'Disclosures y elegibilidad tratados con transparencia.',
          ],
        },
      ],
      disclaimer:
        'La información de esta página es educativa y depende de la situación individual, documentación, mercado y terceros involucrados.',
    },
    seguros: {
      seoTitle: 'Seguros y protección patrimonial | Carmigeli Guilarte',
      eyebrow: 'Protección patrimonial',
      title: 'Lo que construyes necesita una conversación de protección.',
      body: 'Seguros conecta la tranquilidad familiar con decisiones prácticas sobre vida, salud, hogar y continuidad patrimonial.',
      primaryCta: 'Revisar protección',
      secondaryCta: 'Ver alcance',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'Áreas', value: 'Vida, salud y hogar' },
        { label: 'Licencia', value: 'Florida' },
        { label: 'Objetivo', value: 'Cuidar continuidad familiar' },
      ],
      visual: {
        label: 'Ventana de protección',
        title: 'Cobertura, familia y continuidad',
        body: 'La revisión mira qué cambiaría si una decisión financiera o inmobiliaria avanza.',
      },
      sections: [
        {
          eyebrow: 'Protección',
          title: 'La pregunta no es solo qué comprar, sino qué cuidar.',
          body: 'La conversación parte de tu etapa familiar, obligaciones y activos en construcción.',
          items: [
            'Vida para proteger ingresos y dependientes.',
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
            'Ruta de opciones con lenguaje claro.',
          ],
        },
        {
          eyebrow: 'Alcance',
          title: 'Licencia y límites visibles.',
          body: 'Los productos y recomendaciones dependen de licencia, elegibilidad y disponibilidad aplicable.',
          items: [
            'Slot para número de licencia de seguros en Florida.',
            'Aviso claro sobre variaciones por situación individual.',
            'Derivación o delimitación cuando aplique otro profesional.',
          ],
        },
      ],
      disclaimer:
        'La disponibilidad de coberturas depende de elegibilidad, aseguradoras, documentación y regulaciones aplicables. No se garantizan resultados ni aprobaciones.',
    },
    contigoPlus: {
      seoTitle: 'Contigo Plus | Educación financiera y acompañamiento',
      eyebrow: 'Comunidad educativa',
      title: 'Contigo Plus es la extensión para avanzar por etapas.',
      body: 'Una ruta futura de comunidad, recursos y seguimiento para quienes necesitan acompañamiento educativo continuo antes, durante y después de decisiones importantes.',
      primaryCta: 'Agenda tu evaluación',
      secondaryCta: 'Ver para quien es',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'Formato', value: 'Comunidad y recursos' },
        { label: 'Rol', value: 'Educación y acompañamiento' },
        { label: 'Estado', value: 'Ruta futura' },
      ],
      visual: {
        label: 'Contigo Plus',
        title: 'Seguimiento, recursos y claridad compartida',
        body: 'La marca personal sostiene la confianza; la comunidad sostiene el avance por etapas.',
      },
      sections: [
        {
          eyebrow: 'Que es',
          title: 'Un espacio para aprender, ordenar y avanzar.',
          body: 'Contigo Plus se plantea como programa educativo con materiales, checkpoints y acompañamiento.',
          items: [
            'Evaluación de claridad como punto de entrada.',
            'Recursos para fortalecer decisiones financieras cotidianas.',
            'Puente hacia vivienda y protección cuando sea oportuno.',
          ],
        },
        {
          eyebrow: 'Para quien',
          title: 'Para personas que quieren una ruta, no atajos.',
          body: 'La comunidad se diseñará para quienes buscan entender su situación y sostener progreso con acompañamiento.',
          items: [
            'Familias que necesitan ordenar prioridades.',
            'Personas que quieren prepararse para decisiones grandes.',
            'Usuarios bilingües que valoran explicaciones claras.',
          ],
        },
        {
          eyebrow: 'Compliance',
          title: 'Educación primero, límites claros siempre.',
          body: 'El programa no debe confundirse con servicios regulados que requieran otra licencia o promesas de resultados.',
          items: [
            'No sustituye asesorías legales, fiscales o hipotecarias.',
            'No promete aprobaciones ni resultados absolutos.',
            'Los términos finales se definirán antes de lanzamiento comercial.',
          ],
        },
      ],
      disclaimer:
        'Contigo Plus se presenta como plataforma de educación financiera y acompañamiento patrimonial. No sustituye servicios legales, fiscales, hipotecarios o regulados que requieran una licencia específica.',
    },
  },
  en: {
    home: {
      seoTitle: 'Carmigeli Guilarte | Financial Guidance, Home Decisions & Protection',
      eyebrow: 'Carmigeli Guilarte | Central Florida',
      title: 'One guide for financial decisions, home planning, and family protection.',
      body: 'The main page now works as a trust portal. Each path has its own page to explain scope, process, and next step without crowding the experience.',
      primaryCta: 'Schedule Evaluation',
      secondaryCta: 'Explore Paths',
      secondaryHref: '#servicios',
      highlights: [
        { label: 'Language', value: 'Spanish and English' },
        { label: 'Area', value: 'Orlando, Kissimmee & Central Florida' },
        { label: 'Focus', value: 'Education, home, and protection' },
      ],
      visual: {
        label: 'Brand Portal',
        title: 'Understand before deciding',
        body: 'The home page acts as an editorial entry point: authority, paths, and one clear evaluation CTA.',
      },
      sections: [
        {
          eyebrow: 'Architecture',
          title: 'One site, five clear doors.',
          body: 'The personal brand remains the umbrella. Finances, Real Estate, Insurance, and Contigo Plus live as independent routes.',
          items: [
            'Home for orientation and trust.',
            'Internal pages for focused service explanations.',
            'Shared scheduling section for a simple conversion path.',
          ],
        },
      ],
    },
    finanzas: {
      seoTitle: 'Financial Clarity | Carmigeli Guilarte',
      eyebrow: 'Financial clarity',
      title: 'Organize the current stage before making a larger decision.',
      body: 'A clarity evaluation helps you understand priorities, documents, and habits that support a realistic path toward home decisions and protection.',
      primaryCta: 'Schedule Evaluation',
      secondaryCta: 'View Method',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'First', value: 'Stage diagnosis' },
        { label: 'Then', value: 'Action path' },
        { label: 'Always', value: 'No pressure or absolute promises' },
      ],
      visual: {
        label: 'Clarity Route',
        title: 'Order, judgment, and next step',
        body: 'The conversation lowers the noise and separates what is urgent from what matters.',
      },
      sections: [
        {
          eyebrow: 'What We Review',
          title: 'Not everything belongs in the same order.',
          body: 'The goal is to look at the full situation calmly and turn it into actionable priorities.',
          items: [
            'Income, monthly commitments, and room to maneuver.',
            'Documents worth organizing before a home decision.',
            'Habits and checkpoints that support measurable progress.',
          ],
        },
        {
          eyebrow: 'Process',
          title: 'From conversation to an initial path.',
          body: 'The evaluation does not simulate automatic solutions. It translates your stage into a clear list of next steps.',
          items: [
            'Listen to the main goal and perceived blockers.',
            'Organize priorities by impact and urgency.',
            'Define an initial action that does not depend on sales pressure.',
          ],
        },
        {
          eyebrow: 'Scope',
          title: 'Education and personal planning support.',
          body: 'The focus is educational guidance. Any topic requiring a specific professional is clearly scoped.',
          items: [
            'Simple language to understand options.',
            'Guidance without guaranteed outcomes.',
            'Bridge toward home, insurance, or Contigo Plus when useful.',
          ],
        },
      ],
      disclaimer:
        'This path offers financial education and personal planning support. It does not replace legal, tax, mortgage, or other licensed services.',
    },
    realEstate: {
      seoTitle: 'Florida Real Estate | Carmigeli Guilarte',
      eyebrow: 'Real estate decisions',
      title: 'Buying a home in Florida takes context, calm, and preparation.',
      body: 'The Real Estate page focuses on support for understanding the process, preparing documents, and making decisions with local judgment.',
      primaryCta: 'Prepare My Path',
      secondaryCta: 'View Credentials',
      secondaryHref: '#credenciales',
      highlights: [
        { label: 'Framework', value: 'LPT Realty' },
        { label: 'Area', value: 'Central Florida' },
        { label: 'Focus', value: 'Understand before deciding' },
      ],
      visual: {
        label: 'Home Map',
        title: 'Market, documents, and family timing',
        body: 'A purchase is viewed by connecting numbers, life stage, and market reality.',
      },
      sections: [
        {
          eyebrow: 'Preparation',
          title: 'Before searching, understand your starting point.',
          body: 'Preparation reduces improvisation and helps you speak with the right people more confidently.',
          items: [
            'Clarify range, priorities, and family conditions.',
            'Identify documents and conversations that may be needed.',
            'Align expectations with the Central Florida market.',
          ],
        },
        {
          eyebrow: 'Process',
          title: 'A route for moving with judgment.',
          body: 'The support organizes stages so the decision does not depend only on emotion or urgency.',
          items: [
            'Initial reading of needs and areas.',
            'Coordination with applicable professionals when relevant.',
            'Follow-up until options and next steps are clear.',
          ],
        },
        {
          eyebrow: 'Trust',
          title: 'Credentials visible from the start.',
          body: 'The experience presents affiliation, scope, and spaces ready for verifiable license numbers.',
          items: [
            'Florida Real Estate agent with LPT Realty.',
            'Slots prepared for license number and official link.',
            'Disclosures and eligibility discussed transparently.',
          ],
        },
      ],
      disclaimer:
        'The information on this page is educational and depends on individual situation, documentation, market conditions, and third parties involved.',
    },
    seguros: {
      seoTitle: 'Insurance & Family Protection | Carmigeli Guilarte',
      eyebrow: 'Family protection',
      title: 'What you build deserves a protection conversation.',
      body: 'Insurance connects family peace of mind with practical decisions around life, health, home, and continuity.',
      primaryCta: 'Review Protection',
      secondaryCta: 'View Scope',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'Areas', value: 'Life, health, and home' },
        { label: 'License', value: 'Florida' },
        { label: 'Goal', value: 'Protect family continuity' },
      ],
      visual: {
        label: 'Protection Window',
        title: 'Coverage, family, and continuity',
        body: 'The review looks at what may change when a financial or real estate decision moves forward.',
      },
      sections: [
        {
          eyebrow: 'Protection',
          title: 'The question is not only what to buy, but what to care for.',
          body: 'The conversation starts with your family stage, obligations, and assets in progress.',
          items: [
            'Life coverage to protect income and dependents.',
            'Health options according to stage and availability.',
            'Home coverage for risks related to property.',
          ],
        },
        {
          eyebrow: 'Process',
          title: 'Review before choosing.',
          body: 'The goal is to understand needs, compare scope, and avoid choices that do not fit the current stage.',
          items: [
            'Evaluation of family priorities.',
            'Review of current coverage if it exists.',
            'Path of options in clear language.',
          ],
        },
        {
          eyebrow: 'Scope',
          title: 'License and limits remain visible.',
          body: 'Products and recommendations depend on license, eligibility, and applicable availability.',
          items: [
            'Slot for Florida insurance license number.',
            'Clear notice about variations by individual situation.',
            'Referral or scope limit when another professional is needed.',
          ],
        },
      ],
      disclaimer:
        'Coverage availability depends on eligibility, carriers, documentation, and applicable regulations. Results and approvals are not guaranteed.',
    },
    contigoPlus: {
      seoTitle: 'Contigo Plus | Financial Education & Guidance',
      eyebrow: 'Educational community',
      title: 'Contigo Plus is the extension for staged progress.',
      body: 'A future community, resource, and follow-up path for people who need ongoing educational support before, during, and after important decisions.',
      primaryCta: 'Schedule Evaluation',
      secondaryCta: 'See Who It Helps',
      secondaryHref: '#proceso',
      highlights: [
        { label: 'Format', value: 'Community and resources' },
        { label: 'Role', value: 'Education and guidance' },
        { label: 'Status', value: 'Future path' },
      ],
      visual: {
        label: 'Contigo Plus',
        title: 'Follow-up, resources, and shared clarity',
        body: 'The personal brand carries trust; the community carries progress through stages.',
      },
      sections: [
        {
          eyebrow: 'What It Is',
          title: 'A space to learn, organize, and move forward.',
          body: 'Contigo Plus is planned as an educational program with materials, checkpoints, and guidance.',
          items: [
            'Clarity evaluation as the entry point.',
            'Resources to strengthen everyday financial decisions.',
            'Bridge toward home and protection when timely.',
          ],
        },
        {
          eyebrow: 'Who It Helps',
          title: 'For people who want a path, not shortcuts.',
          body: 'The community will be designed for those who want to understand their situation and sustain progress with guidance.',
          items: [
            'Families that need to organize priorities.',
            'People preparing for larger decisions.',
            'Bilingual users who value clear explanations.',
          ],
        },
        {
          eyebrow: 'Compliance',
          title: 'Education first, clear limits always.',
          body: 'The program should not be confused with regulated services requiring another license or promises of results.',
          items: [
            'Does not replace legal, tax, or mortgage services.',
            'Does not promise approvals or absolute outcomes.',
            'Final terms will be defined before commercial launch.',
          ],
        },
      ],
      disclaimer:
        'Contigo Plus is presented as a financial education and wealth guidance platform. It does not replace legal, tax, mortgage, or regulated services requiring a specific license.',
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
