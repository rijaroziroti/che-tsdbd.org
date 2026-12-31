/**
 * Dead by Daylight hero carousel and blog/product imagery.
 */
import { dbd_IMAGE_URLS } from './dbdImageUrls';

export const heroMediaLibrary = [
  {
    id: 'dbd-hero-1',
    hero: true,
    src: dbd_IMAGE_URLS[0],
    alt: 'Dead by Daylight cheat setup tutorial screenshot on PC',
    caption: 'Loader setup',
    captionDesc: 'Full tutorial overlay for Dead by Daylight on Windows',
  },
  {
    id: 'dbd-hero-2',
    hero: true,
    src: dbd_IMAGE_URLS[1],
    alt: 'Dead by Daylight trial screenshot with player overlay',
    caption: 'Player ESP',
    captionDesc: 'Player markers and HUD information during a trial',
  },
  {
    id: 'dbd-hero-3',
    hero: true,
    src: dbd_IMAGE_URLS[2],
    alt: 'Dead by Daylight player awareness screenshot',
    caption: 'Player awareness',
    captionDesc: 'A product screenshot for the listed player awareness options',
  },
  {
    id: 'dbd-hero-4',
    hero: true,
    src: dbd_IMAGE_URLS[3],
    alt: 'Dead by Daylight HUD and marker screenshot',
    caption: 'HUD display',
    captionDesc: 'A product screenshot showing the available display context',
  },
  {
    id: 'dbd-hero-5',
    hero: true,
    src: dbd_IMAGE_URLS[4],
    alt: 'Dead by Daylight product settings screenshot',
    caption: 'Product settings',
    captionDesc: 'A supplied screenshot used to illustrate product details',
  },
  {
    id: 'dbd-hero-6',
    hero: true,
    src: dbd_IMAGE_URLS[5],
    alt: 'Dead by Daylight gameplay capture',
    caption: 'Dead by Daylight run',
    captionDesc: 'A supplied Dead by Daylight screenshot used in the product gallery',
  },
] as const;

/** Blog and product galleries using supplied Dead by Daylight screenshots. */
export const blogMediaLibrary = [
  {
    id: 'dbd-trial-1',
    src: dbd_IMAGE_URLS[0],
    alt: 'Dead by Daylight cheat setup tutorial for guide articles',
    caption: 'Setup walkthrough',
    captionDesc: 'Tutorial capture for blogs and product pages',
  },
  {
    id: 'dbd-trial-2',
    src: dbd_IMAGE_URLS[1],
    alt: 'Dead by Daylight trial screenshot for feature guides',
    caption: 'Trial screenshot',
    captionDesc: 'Supplied screenshot used in awareness guides',
  },
  {
    id: 'dbd-trial-3',
    src: dbd_IMAGE_URLS[2],
    alt: 'Dead by Daylight player overlay screenshot',
    caption: 'Player overlay',
    captionDesc: 'Supplied screenshot used alongside player feature details',
  },
  {
    id: 'dbd-trial-4',
    src: dbd_IMAGE_URLS[3],
    alt: 'Dead by Daylight HUD screenshot for feature guides',
    caption: 'HUD screenshot',
    captionDesc: 'Supplied screenshot used alongside HUD feature details',
  },
  {
    id: 'dbd-trial-5',
    src: dbd_IMAGE_URLS[4],
    alt: 'Dead by Daylight product screenshot for utility details',
    caption: 'Utility screenshot',
    captionDesc: 'Supplied screenshot used in the product utility gallery',
  },
  {
    id: 'dbd-trial-6',
    src: dbd_IMAGE_URLS[5],
    alt: 'Dead by Daylight product screenshot for aim settings',
    caption: 'Aim settings',
    captionDesc: 'Combat module reference shot',
  },
  {
    id: 'dbd-trial-7',
    src: dbd_IMAGE_URLS[4],
    alt: 'Dead by Daylight screenshot used for radar feature details',
    caption: 'Radar feature',
    captionDesc: 'Supplied screenshot used alongside radar information',
  },
] as const;

export type HeroMediaAsset = (typeof heroMediaLibrary)[number];
export type BlogMediaAsset = (typeof blogMediaLibrary)[number];
export type MediaAsset = HeroMediaAsset | BlogMediaAsset;

function findMedia(id: string): MediaAsset | undefined {
  return (
    heroMediaLibrary.find((m) => m.id === id) ?? blogMediaLibrary.find((m) => m.id === id)
  );
}

export function mediaById(id: string): MediaAsset {
  const hit = findMedia(id);
  if (!hit) throw new Error(`Unknown media id: ${id}`);
  return hit;
}

export function blogMediaById(id: string): BlogMediaAsset {
  const hit = blogMediaLibrary.find((m) => m.id === id);
  if (!hit) throw new Error(`Unknown blog media id: ${id}`);
  return hit;
}
