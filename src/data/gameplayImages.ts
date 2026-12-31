import { blogMediaById, blogMediaLibrary, type MediaAsset } from './mediaLibrary';

export interface GameplayImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset): GameplayImage {
  return {
    id: asset.id,
    src: asset.src,
    alt: asset.alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

/** Product galleries — Supabase Dead by Daylight shots (homepage carousel uses heroMediaLibrary). */
export const gameplayImages = {
  espMapOverlay: fromMedia(blogMediaById('dbd-trial-5')),
  skinPreview: fromMedia(blogMediaById('dbd-trial-4')),
  combatOverlay: fromMedia(blogMediaById('dbd-trial-2')),
  aimbotFov: fromMedia(blogMediaById('dbd-trial-6')),
  aimAssist: fromMedia(blogMediaById('dbd-trial-1')),
  playerEsp: fromMedia(blogMediaById('dbd-trial-3')),
  mapOverlayIcon: fromMedia(blogMediaById('dbd-trial-7')),
  espOverview: fromMedia(blogMediaById('dbd-trial-2')),
  menuVisuals: fromMedia(blogMediaById('dbd-trial-3')),
  menuWorld: fromMedia(blogMediaById('dbd-trial-5')),
  menuAimbot: fromMedia(blogMediaById('dbd-trial-6')),
  menuMisc: fromMedia(blogMediaById('dbd-trial-1')),
} as const satisfies Record<string, GameplayImage>;

export type GameplayImageId = keyof typeof gameplayImages;

export function getGameplayImage(id: GameplayImageId): GameplayImage {
  return gameplayImages[id];
}

export const gameplayImageList = Object.values(gameplayImages);

export const NEW_BLOG_COVERS = blogMediaLibrary.map((m) => m.src);

export const NEW_BLOG_ALTS: Record<string, string> = Object.fromEntries(
  blogMediaLibrary.map((m) => [m.src, m.alt]),
);
