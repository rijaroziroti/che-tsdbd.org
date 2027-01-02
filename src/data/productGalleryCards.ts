import { PRODUCT_BASE } from '../config/site';

const inRaidGalleryImages = [
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/once-human/f2609d45-0e57-4a51-9200-e519edcad54a/1798664931188-k2jl5x-once-human-image-6.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/once-human/f2609d45-0e57-4a51-9200-e519edcad54a/1798664924351-43148y-once-human-image-4.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/once-human/f2609d45-0e57-4a51-9200-e519edcad54a/1798664918777-gwngzy-once-human-image-2.webp',
] as const;

export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
  href: string;
}

/** In-raid gallery cards on the Once Human products hub. */
export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'oncehuman-player-esp',
    title: 'Player awareness in the field',
    image: inRaidGalleryImages[0],
    imageAlt: 'Once Human player awareness in the field',
    tag: 'Awareness',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'Keep nearby player markers easy to read.',
      'Use awareness settings to scan the area.',
      'Keep the display simple during busy encounters.',
    ],
  },
  {
    id: 'oncehuman-loot-esp',
    title: 'Read the field with clear markers',
    image: inRaidGalleryImages[1],
    imageAlt: 'Once Human field view with player markers',
    tag: 'Player ESP',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'Keep player markers clear across different environments.',
      'Separate player and object indicators for faster reads.',
      'Reduce overlay clutter before moving through dense areas.',
    ],
  },
  {
    id: 'oncehuman-combat-aim',
    title: 'Keep combat information in view',
    image: inRaidGalleryImages[2],
    imageAlt: 'Once Human combat view and HUD',
    tag: 'Combat HUD',
    href: `${PRODUCT_BASE}pro/`,
    points: [
      'Keep the HUD readable while moving through the field.',
      'Use clear cues when the scene is dark or crowded.',
      'Show only the markers that help with your next decision.',
    ],
  },
];
