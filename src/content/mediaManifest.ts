const homeDecisionMap = new URL(
  '../assets/generated/home-decision-map-v1.webp',
  import.meta.url,
).href;
const financialClarity = new URL(
  '../assets/generated/financial-clarity-v1.webp',
  import.meta.url,
).href;
const realEstateDecision = new URL(
  '../assets/generated/real-estate-decision-v1.webp',
  import.meta.url,
).href;
const familyProtection = new URL(
  '../assets/generated/family-protection-v1.webp',
  import.meta.url,
).href;
const contigoPlusPlatform = new URL(
  '../assets/generated/contigo-plus-platform-v1.webp',
  import.meta.url,
).href;
const advisorConversation = new URL(
  '../assets/generated/advisor-conversation-v2.webp',
  import.meta.url,
).href;
const financialGuidance = new URL(
  '../assets/generated/financial-guidance-v2.webp',
  import.meta.url,
).href;
const homePlanning = new URL(
  '../assets/generated/home-planning-v2.webp',
  import.meta.url,
).href;
const familyProtectionConversation = new URL(
  '../assets/generated/family-protection-conversation-v2.webp',
  import.meta.url,
).href;

export type MediaService =
  | 'home'
  | 'financial-clarity'
  | 'real-estate-decision'
  | 'family-protection'
  | 'contigo-plus';
export type MediaKind = 'image' | 'video-loop' | 'placeholder';
export type MediaStatus = 'planned' | 'generated' | 'approved' | 'replaced-by-real-photo';
export type MediaUsage =
  | 'hero'
  | 'story-scene'
  | 'service-card'
  | 'contigo'
  | 'about'
  | 'possibility';
export type VisualRouteId = 'home' | 'finanzas' | 'realEstate' | 'seguros' | 'contigoPlus';

export interface MediaManifestItem {
  id: string;
  service: MediaService;
  kind: MediaKind;
  usage: MediaUsage;
  aspect: '16:9' | '4:5' | '9:16';
  alt: string;
  prompt: string;
  negativePrompt: string;
  videoPrompt?: string;
  src?: string;
  mobileSrc?: string;
  status: MediaStatus;
}

const noComplianceVisuals =
  'No visible text, no logos, no numbers, no readable documents, no promises, no financial rating graphics.';

export const mediaManifest: Record<string, MediaManifestItem> = {
  'home-decision-map-v1': {
    id: 'home-decision-map-v1',
    service: 'home',
    kind: 'image',
    usage: 'hero',
    aspect: '16:9',
    alt: 'Cinematic abstract decision map over dark glass and Central Florida architecture.',
    prompt:
      'Cinematic luxury editorial background, abstract decision map made of thin champagne-gold lines over dark glass panels, subtle Central Florida architectural silhouettes, warm reflections, deep navy black atmosphere, premium financial planning aesthetic, realistic light, fine film grain, elegant negative space for website typography.',
    negativePrompt:
      'No visible words, no readable documents, no bank logos, no exaggerated wealth symbols, no smiling stock-photo pose, no neon cyber look, no financial rating graphics.',
    videoPrompt:
      'Six-second seamless ambient loop: thin champagne decision lines slowly glow across dark glass panels and subtle Central Florida architectural silhouettes, warm reflections move gently, no text, no logos, no numbers.',
    src: homeDecisionMap,
    status: 'generated',
  },
  'financial-clarity-v1': {
    id: 'financial-clarity-v1',
    service: 'financial-clarity',
    kind: 'image',
    usage: 'story-scene',
    aspect: '16:9',
    alt: 'Cinematic close-up of a professional Hispanic man looking tired at a dark desk.',
    prompt:
      'A close-up cinematic photo of a professional Hispanic man in Orlando looking tired, sitting at a dark elegant desk at night with an open laptop, warm gold and champagne light from the screen reflecting on his face, deep navy-black ambient background, realistic skin tones, film grain, highly detailed, raw styling, focused on emotional exhaustion, elegant composition with negative space for web typography, 8k resolution, no readable text on screen.',
    negativePrompt:
      'No readable text on screen, no debt letters, no visible account details, no before-and-after graphics, no bank logos, no financial rating graphics.',
    videoPrompt:
      'Six-second seamless cinematic loop: warm gold light slowly shifts across the tired professional sitting at a dark desk, open laptop screen reflection moving gently on his face, calm emotional mood, no text, no logos, no numbers.',
    src: financialClarity,
    status: 'generated',
  },
  'real-estate-decision-v1': {
    id: 'real-estate-decision-v1',
    service: 'real-estate-decision',
    kind: 'image',
    usage: 'story-scene',
    aspect: '16:9',
    alt: 'Hispanic family in car looking at their dream home in Florida.',
    prompt:
      'Cinematic atmospheric shot of a young Hispanic couple with a child sitting inside a car looking out the window at a beautiful modern suburban family home in Central Florida, soft rain droplets on the car window, warm golden light inside the house window, twilight background, deep navy and warm champagne gold accents, melancholic yet hopeful mood, depth of field, photorealistic, 8k, elegant composition.',
    negativePrompt:
      'No sold sign, no mortgage rate numbers, no legal document text, no exaggerated luxury mansion, no readable documents, no bank logos, no text.',
    videoPrompt:
      'Six-second seamless cinematic loop: soft rain droplets slide down the car window reflecting twilight and warm golden light from a modern family home, couple silhouette sitting calmly inside, no text, no logos.',
    src: realEstateDecision,
    status: 'generated',
  },
  'family-protection-v1': {
    id: 'family-protection-v1',
    service: 'family-protection',
    kind: 'image',
    usage: 'story-scene',
    aspect: '16:9',
    alt: 'Beautiful modern Florida house exterior at golden hour with family.',
    prompt:
      'A beautiful modern Florida house exterior during golden hour, a Hispanic family playing in the front yard with a dog, warm sunlight filtering through palm trees, deep twilight background, peaceful, safe, high-end real estate photography, editorial design, rich colors with champagne gold highlights, feeling of financial security and protection, elegant composition with balanced negative space, no readable text.',
    negativePrompt:
      'No fear-based disaster imagery, no medical emergency, no policy numbers, no text overlays, no readable policy text, no logos, no numbers.',
    videoPrompt:
      'Six-second seamless cinematic loop: warm sunlight filters through palm trees in a modern Florida front yard during golden hour, gentle breeze moving leaves, warm home atmosphere, no text, no logos.',
    src: familyProtection,
    status: 'generated',
  },
  'contigo-plus-platform-v1': {
    id: 'contigo-plus-platform-v1',
    service: 'contigo-plus',
    kind: 'image',
    usage: 'contigo',
    aspect: '16:9',
    alt: 'Warm and professional Hispanic female financial advisor with a client.',
    prompt:
      'A professional and warm Hispanic female financial advisor with long dark hair, smiling gently, talking to a client in a modern, dark luxury office in Orlando, Florida, with soft warm golden and deep teal lighting accents, a large green plant in the background, elegant luxury minimalist aesthetic, high-end photography, soft focus, authentic emotion, 8k, negative space for layout balance, no readable text.',
    negativePrompt:
      'No app UI screenshots, no stock market charts, no crypto imagery, no visible app UI text, no financial rating graphics, no text, no logos.',
    videoPrompt:
      'Six-second seamless loop: warm sunset light shifts gently in a modern office, a professional advisor converses calmly, soft out-of-focus plants and shadows, no text, no logos.',
    src: contigoPlusPlatform,
    status: 'generated',
  },
  'advisor-conversation-v2': {
    id: 'advisor-conversation-v2',
    service: 'home',
    kind: 'image',
    usage: 'about',
    aspect: '16:9',
    alt: 'Professional Hispanic advisor calmly speaking with a client in a warm Central Florida office.',
    prompt:
      'Professional Hispanic female advisor calmly explaining a financial and home-planning path to a client across a dark glass desk in a refined modern office in Orlando, Florida, warm natural light, subtle architectural lines, plant in the background, premium editorial photography, negative space for website typography.',
    negativePrompt:
      'No visible words, no readable documents, no logos, no brand marks, no numbers, no financial charts, no certificates, no text overlays, no watermarks.',
    src: advisorConversation,
    status: 'generated',
  },
  'financial-guidance-v2': {
    id: 'financial-guidance-v2',
    service: 'financial-clarity',
    kind: 'image',
    usage: 'possibility',
    aspect: '16:9',
    alt: 'Hands organizing blank planning materials on a dark glass desk during a calm financial guidance conversation.',
    prompt:
      'Close cinematic scene of a Hispanic adult organizing personal finances with a trusted advisor nearby, hands arranging a notebook, simple folders, and a tablet on a dark glass desk, refined Central Florida office, warm lamp light, palm shadows, calm evening atmosphere.',
    negativePrompt:
      'No visible words, no readable papers, no logos, no numbers, no financial charts, no credit-score graphics, no text overlays, no watermarks.',
    src: financialGuidance,
    status: 'generated',
  },
  'home-planning-v2': {
    id: 'home-planning-v2',
    service: 'real-estate-decision',
    kind: 'image',
    usage: 'possibility',
    aspect: '16:9',
    alt: 'Hispanic couple reviewing a Central Florida home plan with an advisor in a warm real estate setting.',
    prompt:
      'Hispanic couple in a calm conversation with a trusted advisor about buying a home in Central Florida, reviewing a small house model and keys on a dark glass table, elegant real estate lounge, warm evening window light, premium cinematic editorial photography.',
    negativePrompt:
      'No visible words, no readable documents, no logos, no sold sign, no mortgage rates, no numbers, no financial charts, no text overlays, no watermarks.',
    src: homePlanning,
    status: 'generated',
  },
  'family-protection-conversation-v2': {
    id: 'family-protection-conversation-v2',
    service: 'family-protection',
    kind: 'image',
    usage: 'possibility',
    aspect: '16:9',
    alt: 'Hispanic family having a calm protection-planning conversation at home near sunset.',
    prompt:
      'Warm cinematic scene of a Hispanic family seated together at home during a calm protection-planning conversation, advisor shown as a listening presence, modern Central Florida interior at golden hour, palm shadows through a large window, premium editorial photography.',
    negativePrompt:
      'No visible words, no readable policy papers, no logos, no keys, no policy numbers, no disaster imagery, no medical emergency, no text overlays, no watermarks.',
    src: familyProtectionConversation,
    status: 'generated',
  },
  'financial-clarity-placeholder': {
    id: 'financial-clarity-placeholder',
    service: 'financial-clarity',
    kind: 'placeholder',
    usage: 'story-scene',
    aspect: '16:9',
    alt: 'Abstract glass composition representing financial clarity and planning.',
    prompt:
      'Cinematic close-up of a Hispanic professional at a dark elegant desk in Central Florida, organizing personal finance documents with a notebook, a closed laptop, warm light, and a simple planning map.',
    negativePrompt: noComplianceVisuals,
    status: 'planned',
  },
  'real-estate-decision-placeholder': {
    id: 'real-estate-decision-placeholder',
    service: 'real-estate-decision',
    kind: 'placeholder',
    usage: 'story-scene',
    aspect: '16:9',
    alt: 'Abstract glass composition representing a calm Central Florida home decision.',
    prompt:
      'Warm cinematic scene of a Hispanic couple reviewing a Central Florida home option with a trusted advisor at a glass table, soft evening light, subtle house model and keys.',
    negativePrompt: noComplianceVisuals,
    status: 'planned',
  },
  'family-protection-placeholder': {
    id: 'family-protection-placeholder',
    service: 'family-protection',
    kind: 'placeholder',
    usage: 'story-scene',
    aspect: '16:9',
    alt: 'Abstract glass composition representing family and wealth protection.',
    prompt:
      'Cinematic close-up of hands placing house keys beside a clean closed folder on a dark glass table, warm home light in the background, calm family protection mood.',
    negativePrompt: noComplianceVisuals,
    status: 'planned',
  },
};

export const routeVisualMediaIds: Record<VisualRouteId, string> = {
  home: 'home-decision-map-v1',
  finanzas: 'financial-clarity-v1',
  realEstate: 'real-estate-decision-v1',
  seguros: 'family-protection-v1',
  contigoPlus: 'contigo-plus-platform-v1',
};

export function getMediaAsset(mediaId: string): MediaManifestItem | undefined {
  return mediaManifest[mediaId];
}

export function getRouteVisualMedia(routeId: VisualRouteId): MediaManifestItem | undefined {
  return getMediaAsset(routeVisualMediaIds[routeId]);
}
