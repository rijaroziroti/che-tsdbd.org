/**
 * Once Human hero carousel and blog/product imagery.
 */
import { oncehuman_IMAGE_URLS } from './oncehumanImageUrls';

export const heroMediaLibrary = [
  {
    id: 'oncehuman-hero-1',
    hero: true,
    src: oncehuman_IMAGE_URLS[0],
    alt: 'Once Human cheat setup tutorial screenshot on PC',
    caption: 'Loader setup',
    captionDesc: 'Full tutorial overlay for Once Human on Windows',
  },
  {
    id: 'oncehuman-hero-2',
    hero: true,
    src: oncehuman_IMAGE_URLS[1],
    alt: 'Once Human session screenshot with player overlay',
    caption: 'Player ESP',
    captionDesc: 'Player markers and HUD information during a session',
  },
  {
    id: 'oncehuman-hero-3',
    hero: true,
    src: oncehuman_IMAGE_URLS[2],
    alt: 'Once Human player awareness screenshot',
    caption: 'Player awareness',
    captionDesc: 'A product screenshot for the listed player awareness options',
  },
  {
    id: 'oncehuman-hero-4',
    hero: true,
    src: oncehuman_IMAGE_URLS[3],
    alt: 'Once Human HUD and marker screenshot',
    caption: 'HUD display',
    captionDesc: 'A product screenshot showing the available display context',
  },
  {
    id: 'oncehuman-hero-5',
    hero: true,
    src: oncehuman_IMAGE_URLS[4],
    alt: 'Once Human product settings screenshot',
    caption: 'Product settings',
    captionDesc: 'A supplied screenshot used to illustrate product details',
  },
  {
    id: 'oncehuman-hero-6',
    hero: true,
    src: oncehuman_IMAGE_URLS[5],
    alt: 'Once Human gameplay capture',
    caption: 'Once Human run',
    captionDesc: 'A supplied Once Human screenshot used in the product gallery',
  },
] as const;

/** Blog and product galleries using supplied Once Human screenshots. */
export const blogMediaLibrary = [
  {
    id: 'oncehuman-session-1',
    src: oncehuman_IMAGE_URLS[0],
    alt: 'Once Human cheat setup tutorial for guide articles',
    caption: 'Setup walkthrough',
    captionDesc: 'Tutorial capture for blogs and product pages',
  },
  {
    id: 'oncehuman-session-2',
    src: oncehuman_IMAGE_URLS[1],
    alt: 'Once Human session screenshot for feature guides',
    caption: 'session screenshot',
    captionDesc: 'Supplied screenshot used in awareness guides',
  },
  {
    id: 'oncehuman-session-3',
    src: oncehuman_IMAGE_URLS[2],
    alt: 'Once Human player overlay screenshot',
    caption: 'Player overlay',
    captionDesc: 'Supplied screenshot used alongside player feature details',
  },
  {
    id: 'oncehuman-session-4',
    src: oncehuman_IMAGE_URLS[3],
    alt: 'Once Human HUD screenshot for feature guides',
    caption: 'HUD screenshot',
    captionDesc: 'Supplied screenshot used alongside HUD feature details',
  },
  {
    id: 'oncehuman-session-5',
    src: oncehuman_IMAGE_URLS[4],
    alt: 'Once Human product screenshot for utility details',
    caption: 'Utility screenshot',
    captionDesc: 'Supplied screenshot used in the product utility gallery',
  },
  {
    id: 'oncehuman-session-6',
    src: oncehuman_IMAGE_URLS[5],
    alt: 'Once Human product screenshot for aim settings',
    caption: 'Aim settings',
    captionDesc: 'Combat module reference shot',
  },
  {
    id: 'oncehuman-session-7',
    src: oncehuman_IMAGE_URLS[4],
    alt: 'Once Human screenshot used for radar feature details',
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
