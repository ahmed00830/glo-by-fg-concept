import collectionRingsImg from '../assets/collection-rings.jpg';
import collectionEarringsImg from '../assets/collection-earrings.jpg';
import collectionEmeraldStoriesImg from '../assets/collection-emerald-stories.jpg';
import collectionModernClassicsImg from '../assets/collection-modern-classics.jpg';
import heroEditorialEmeraldImg from '../assets/hero-editorial-emerald.jpg';
import pieceEarringsAltImg from '../assets/piece-earrings-alt.jpg';
import showroomCairoImg from '../assets/showroom-cairo.jpg';

export const BRAND_LINKS = {
  instagram: 'https://www.instagram.com/globyfg/',
  linkedin: 'https://eg.linkedin.com/company/glo-by-fg',
} as const;

export const HERO_IMAGE = heroEditorialEmeraldImg;
export const PHILOSOPHY_IMAGE = pieceEarringsAltImg;
export const CRAFTSMANSHIP_IMAGE = collectionEarringsImg;
export const SHOWROOM_IMAGE = showroomCairoImg;

export type CollectionSlug =
  | 'all'
  | 'sculptural-rings'
  | 'art-of-earrings'
  | 'emerald-stories'
  | 'modern-classics';

export interface ConceptCollection {
  id: Exclude<CollectionSlug, 'all'>;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export const CONCEPT_COLLECTIONS: ConceptCollection[] = [
  {
    id: 'sculptural-rings',
    index: '01',
    title: 'Sculptural Rings',
    subtitle: 'Concept Collection Study',
    description:
      'Architectural silhouettes cast in restrained proportions, balancing negative space with crisp geometric light.',
    image: collectionRingsImg,
    imageAlt: 'Two architectural brushed champagne-metal rings with geometric diamond accents on travertine stone',
    objectPosition: 'center center',
  },
  {
    id: 'art-of-earrings',
    index: '02',
    title: 'The Art of Earrings',
    subtitle: 'Concept Collection Study',
    description:
      'Asymmetric balance and fluid poise—ear sculptures designed to frame movement rather than sit passively.',
    image: collectionEarringsImg,
    imageAlt: 'Sculptural asymmetric brushed champagne-gold and diamond drop earrings on warm ivory plaster',
    objectPosition: 'center center',
  },
  {
    id: 'emerald-stories',
    index: '03',
    title: 'Emerald Stories',
    subtitle: 'Concept Collection Study',
    description:
      'A chromatic study in deep forest green and warm stone, celebrating natural gemstones as focal architecture.',
    image: collectionEmeraldStoriesImg,
    imageAlt: 'Emerald jewelry concept study with deep green gemstones and warm stone tones',
    objectPosition: 'center center',
  },
  {
    id: 'modern-classics',
    index: '04',
    title: 'Modern Classics',
    subtitle: 'Concept Collection Study',
    description:
      'Quiet, enduring forms pared back to pure line, proportion, and tactile surface.',
    image: collectionModernClassicsImg,
    imageAlt: 'Timeless fine jewelry composition with restrained editorial lighting',
    objectPosition: 'center 40%',
  },
];

export interface ConceptPiece {
  id: string;
  title: string;
  collectionId: Exclude<CollectionSlug, 'all'>;
  collectionLabel: string;
  studyCode: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  imageScale?: number;
  formNote: string;
  intent: string;
}

export const CONCEPT_PIECES: ConceptPiece[] = [
  {
    id: 'monolith-band-study',
    title: 'Monolith Twin Band Study',
    collectionId: 'sculptural-rings',
    collectionLabel: 'Sculptural Rings',
    studyCode: 'CONCEPT PIECE — STUDY 01',
    image: collectionRingsImg,
    imageAlt: 'Concept study of architectural twin bands on travertine stone',
    objectPosition: 'center 62%',
    formNote: 'Stepped architectural profile with recessed light-catching facets.',
    intent:
      'An exploration of dual-plane symmetry and brushed surface tension, conceived as miniature wearable sculpture.',
  },
  {
    id: 'pendulum-drop-study',
    title: 'Pendulum Drop Study',
    collectionId: 'art-of-earrings',
    collectionLabel: 'The Art of Earrings',
    studyCode: 'CONCEPT PIECE — STUDY 02',
    image: collectionEarringsImg,
    imageAlt: 'Concept study of asymmetric drop earrings on warm ivory plaster',
    objectPosition: 'center 52%',
    formNote: 'Counterweighted asymmetric suspension with crisp linear articulation.',
    intent:
      'Designed around subtle kinetic balance, allowing light to shift across the ear as the wearer moves.',
  },
  {
    id: 'korba-plinth-study',
    title: 'Korba Emerald Plinth Study',
    collectionId: 'emerald-stories',
    collectionLabel: 'Emerald Stories',
    studyCode: 'CONCEPT PIECE — STUDY 03',
    image: collectionEmeraldStoriesImg,
    imageAlt: 'Emerald jewelry concept study with deep green gemstones and warm stone tones',
    objectPosition: 'center center',
    formNote: 'Deep forest-green gemstone study framed by warm metal and stone-toned light.',
    intent:
      'A chromatic study celebrating emerald presence through restrained proportion, clarity, and architectural balance.',
  },
  {
    id: 'ivory-arc-ear-study',
    title: 'Ivory Arc Ear Sculpture',
    collectionId: 'art-of-earrings',
    collectionLabel: 'The Art of Earrings',
    studyCode: 'CONCEPT PIECE — STUDY 04',
    image: pieceEarringsAltImg,
    imageAlt: 'Concept study of sculptural earrings resting on ivory plaster',
    objectPosition: 'center 55%',
    formNote: 'Curved tension line meeting a clean, minimal drop silhouette.',
    intent:
      'A study in restraint—removing ornamental excess so proportion and shadow carry the visual weight.',
  },
  {
    id: 'bezel-horizon-study',
    title: 'Horizon Bezel Ring Study',
    collectionId: 'modern-classics',
    collectionLabel: 'Modern Classics',
    studyCode: 'CONCEPT PIECE — STUDY 05',
    image: collectionRingsImg,
    imageAlt: 'Close-up concept study of minimalist bezel ring geometry',
    objectPosition: '36% 66%',
    imageScale: 1.25,
    formNote: 'Low-profile architectural band engineered for everyday permanence.',
    intent:
      'Reimagines classic solitaire geometry through a contemporary, unhurried lens.',
  },
  {
    id: 'gallery-column-study',
    title: 'Columnar Cuff & Band Study',
    collectionId: 'modern-classics',
    collectionLabel: 'Modern Classics',
    studyCode: 'CONCEPT PIECE — STUDY 06',
    image: pieceEarringsAltImg,
    imageAlt: 'Concept study of refined minimalist jewelry form on stone',
    objectPosition: '48% 35%',
    imageScale: 1.18,
    formNote: 'Clean cylindrical volume with softly chamfered inner edges.',
    intent:
      'Conceived as an everyday personal signature—tactile, balanced, and unmistakably modern.',
  },
];

export interface AcademyTopic {
  index: string;
  tag: string;
  title: string;
  summary: string;
  details: string[];
}

export const GLO_ACADEMY_TOPICS: AcademyTopic[] = [
  {
    index: '01',
    tag: 'Material Transparency',
    title: 'Lab-Grown Diamonds',
    summary:
      'Created in controlled laboratory environments that replicate the high-pressure, high-temperature or chemical vapor deposition conditions under which diamonds crystallize.',
    details: [
      'Share the same crystal structure and optical properties as mined diamonds.',
      'Offer a contemporary pathway for architectural cuts and modern fine jewelry design.',
      'Selected for clarity of form, precision cutting, and transparent origin.',
    ],
  },
  {
    index: '02',
    tag: 'Geological Character',
    title: 'Natural Gemstones',
    summary:
      'Formed over geological eras within the earth, natural colored gemstones—such as emeralds—carry subtle variations in tone, saturation, and internal character.',
    details: [
      'Natural inclusions are an inherent signature of a stone’s geological formation.',
      'Color depth and light behavior guide each setting’s architectural proportion.',
      'Valued for individuality—no two natural stones present identical internal landscapes.',
    ],
  },
  {
    index: '03',
    tag: 'Informed Choice',
    title: 'Design Over Convention',
    summary:
      'Understanding the distinction between lab-grown diamonds and natural gemstones empowers wearers to choose pieces based on personal meaning, aesthetic intent, and transparency.',
    details: [
      'Both pathways deserve clear, honest language without exaggerated claims.',
      'Every stone is treated as an architectural element serving the overall sculpture.',
      'Individuality begins with knowing what you wear and why it resonates.',
    ],
  },
];
