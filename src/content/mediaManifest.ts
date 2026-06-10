export type MediaService = 'financial-clarity' | 'real-estate-decision' | 'family-protection';
export type MediaKind = 'image' | 'video-loop' | 'placeholder';
export type MediaStatus = 'planned' | 'generated' | 'approved' | 'replaced-by-real-photo';

export interface MediaManifestItem {
  id: string;
  service: MediaService;
  kind: MediaKind;
  aspect: '16:9' | '4:5' | '9:16';
  alt: string;
  prompt: string;
  negativePrompt: string;
  status: MediaStatus;
}

export const mediaManifest: Record<string, MediaManifestItem> = {
  'financial-clarity-placeholder': {
    id: 'financial-clarity-placeholder',
    service: 'financial-clarity',
    kind: 'placeholder',
    aspect: '16:9',
    alt: 'Abstract glass composition representing financial clarity and planning.',
    prompt:
      'Cinematic close-up of a Hispanic professional at a dark elegant desk in Central Florida, organizing personal finance documents with a notebook, a closed laptop, a warm table lamp, and a simple hand-drawn planning map, calm focused mood, premium editorial photography, shallow depth of field, realistic skin tones, dark navy and champagne color palette, no readable text, no numbers, no logos.',
    negativePrompt:
      'No distress exaggeration, no visible account details, no before-and-after graphics, no financial rating graphics, no text overlays.',
    status: 'planned',
  },
  'real-estate-decision-placeholder': {
    id: 'real-estate-decision-placeholder',
    service: 'real-estate-decision',
    kind: 'placeholder',
    aspect: '16:9',
    alt: 'Abstract glass composition representing a calm Central Florida home decision.',
    prompt:
      'Warm cinematic scene of a Hispanic couple reviewing a Central Florida home option with a trusted advisor at a glass table, soft evening light, subtle house model and keys in the foreground, elegant real estate office atmosphere, hopeful but grounded emotion, premium editorial photography, dark glass and champagne accents, shallow depth of field, no readable documents, no logos, no text.',
    negativePrompt:
      'No sold sign, no promised outcome message, no mortgage rate numbers, no legal document text, no exaggerated luxury mansion.',
    status: 'planned',
  },
  'family-protection-placeholder': {
    id: 'family-protection-placeholder',
    service: 'family-protection',
    kind: 'placeholder',
    aspect: '16:9',
    alt: 'Abstract glass composition representing family and wealth protection.',
    prompt:
      'Cinematic close-up of hands placing house keys beside a clean insurance folder on a dark glass table, warm home light in the background, sense of calm family protection, premium editorial style, Central Florida residential mood, champagne highlights, realistic shadows, shallow depth of field, no readable policy text, no logos, no numbers.',
    negativePrompt:
      'No fear-based disaster imagery, no medical emergency, no policy numbers, no text overlays, no cartoon shield icons.',
    status: 'planned',
  },
};
