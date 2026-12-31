import { PRODUCT_BASE } from '../config/site';
import { dbd_RAID_IMAGE_URLS } from './dbdImageUrls';

export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
  href: string;
}

/** In-raid gallery cards on the Dead by Daylight products hub. */
export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'dbd-player-esp',
    title: 'Downed survivor beneath the burning pallet',
    image: dbd_RAID_IMAGE_URLS[0],
    imageAlt: 'Downed survivor beneath a burning pallet in Dead by Daylight',
    tag: 'Survivor state',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'Keep the downed survivor and nearby pallet in view.',
      'Use survivor-state markers to read the moment at a glance.',
      'Keep the overlay simple when the trial gets busy.',
    ],
  },
  {
    id: 'dbd-loot-esp',
    title: 'Read the haunted ruins with neon ESP',
    image: dbd_RAID_IMAGE_URLS[1],
    imageAlt: 'Haunted ruins in Dead by Daylight with neon ESP overlays',
    tag: 'Neon ESP',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'Use high-contrast markers against the dark ruins.',
      'Separate player and objective indicators for faster reads.',
      'Reduce overlay clutter before moving through tight spaces.',
    ],
  },
  {
    id: 'dbd-combat-aim',
    title: 'Follow the neon corridor escape HUD',
    image: dbd_RAID_IMAGE_URLS[2],
    imageAlt: 'Neon corridor and escape HUD in Dead by Daylight',
    tag: 'Escape HUD',
    href: `${PRODUCT_BASE}pro/`,
    points: [
      'Keep the escape HUD readable as you move through the corridor.',
      'Use clear route cues when the scene is dark or crowded.',
      'Show only the markers that help with your next decision.',
    ],
  },
];
