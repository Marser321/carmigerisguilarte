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

export type MediaService =
  | 'home'
  | 'financial-clarity'
  | 'real-estate-decision'
  | 'family-protection'
  | 'contigo-plus';
export type MediaKind = 'image' | 'video-loop' | 'placeholder';
export type MediaStatus = 'planned' | 'generated' | 'approved' | 'replaced-by-real-photo';
export type MediaUsage = 'hero' | 'story-scene' | 'service-card' | 'contigo';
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
    alt: 'Calm Hispanic professional organizing financial planning documents at a dark desk.',
    prompt:
      'Cinematic close-up of a Hispanic professional at a dark elegant desk in Central Florida, organizing personal finance documents with a notebook, a closed laptop, a warm table lamp, and a simple hand-drawn planning map, calm focused mood, premium editorial photography, shallow depth of field, realistic skin tones, dark navy and champagne color palette.',
    negativePrompt:
      'No distress exaggeration, no debt letters, no visible account details, no before-and-after graphics, no financial rating graphics, no text overlays.',
    videoPrompt:
      'Six-second seamless cinematic loop: thin champagne lines slowly align across a dark glass desk, papers and notebook remain softly out of focus, warm light moves gently left to right, calm financial planning mood, no text, no logos, no numbers.',
    src: financialClarity,
    status: 'generated',
  },
  'real-estate-decision-v1': {
    id: 'real-estate-decision-v1',
    service: 'real-estate-decision',
    kind: 'image',
    usage: 'story-scene',
    aspect: '16:9',
    alt: 'Hispanic couple reviewing a Central Florida home option with an advisor.',
    prompt:
      'Warm cinematic scene of a Hispanic couple reviewing a Central Florida home option with a trusted advisor at a glass table, soft evening light, subtle house model and keys in the foreground, elegant real estate office atmosphere, hopeful but grounded emotion, premium editorial photography, dark glass and champagne accents, shallow depth of field.',
    negativePrompt:
      'No sold sign, no promised outcome message, no mortgage rate numbers, no legal document text, no exaggerated luxury mansion, no readable documents, no logos, no text.',
    videoPrompt:
      'Six-second seamless cinematic loop: a subtle outline of a Central Florida home appears as light travels along thin champagne architectural lines over dark glass, keys softly blurred in the foreground, no text, no logos, no numbers.',
    src: realEstateDecision,
    status: 'generated',
  },
  'family-protection-v1': {
    id: 'family-protection-v1',
    service: 'family-protection',
    kind: 'image',
    usage: 'story-scene',
    aspect: '16:9',
    alt: 'House keys and a closed folder on dark glass with a calm family setting behind.',
    prompt:
      'Cinematic close-up of hands placing house keys beside a clean closed insurance folder on a dark glass table, warm home light in the background, sense of calm family protection, premium editorial style, Central Florida residential mood, champagne highlights, realistic shadows, shallow depth of field.',
    negativePrompt:
      'No fear-based disaster imagery, no medical emergency, no policy numbers, no text overlays, no cartoon shield icons, no readable policy text, no logos, no numbers.',
    videoPrompt:
      'Six-second seamless cinematic loop: warm light passes over house keys and a clean closed folder on dark glass, a soft protective reflection appears and fades, no text, no logos, no numbers.',
    src: familyProtection,
    status: 'generated',
  },
  'contigo-plus-platform-v1': {
    id: 'contigo-plus-platform-v1',
    service: 'contigo-plus',
    kind: 'image',
    usage: 'contigo',
    aspect: '16:9',
    alt: 'Abstract teal and champagne glass pathway for the Contigo Plus education platform.',
    prompt:
      'Abstract premium platform scene, layered translucent teal and champagne glass panels forming a guided pathway, subtle financial education workspace elements, calm human-centered technology atmosphere, dark emerald navy background, cinematic lighting, fine grain, refined and elegant, with negative space for UI overlays.',
    negativePrompt:
      'No crypto imagery, no stock market charts, no visible app UI text, no neon gaming aesthetic, no financial rating graphics, no text, no logos, no numbers.',
    videoPrompt:
      'Six-second seamless loop: layered translucent teal and champagne glass panels gently open into a guided pathway, soft light travels forward, calm education platform atmosphere, no text, no logos, no numbers.',
    src: contigoPlusPlatform,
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
