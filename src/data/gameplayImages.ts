import { blogMediaById, blogMediaLibrary, type MediaAsset } from './mediaLibrary';

export interface GameplayImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset, alt = asset.alt): GameplayImage {
  return {
    id: asset.id,
    src: asset.src,
    alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

/** Product galleries — Supabase Once Human shots (homepage carousel uses heroMediaLibrary). */
export const gameplayImages = {
  espMapOverlay: fromMedia(blogMediaById('oncehuman-session-5')),
  skinPreview: fromMedia(blogMediaById('oncehuman-session-4')),
  combatOverlay: fromMedia(blogMediaById('oncehuman-session-2'), 'Once Human combat overlay product screenshot'),
  aimbotFov: fromMedia(blogMediaById('oncehuman-session-6'), 'Once Human FOV and aim settings screenshot'),
  aimAssist: fromMedia(blogMediaById('oncehuman-session-1')),
  playerEsp: fromMedia(blogMediaById('oncehuman-session-3'), 'Once Human player ESP screenshot with on-screen markers'),
  mapOverlayIcon: fromMedia(blogMediaById('oncehuman-session-7')),
  espOverview: fromMedia(blogMediaById('oncehuman-session-2'), 'Once Human ESP overview product screenshot'),
  menuVisuals: fromMedia(blogMediaById('oncehuman-session-3'), 'Once Human visual menu settings screenshot'),
  menuWorld: fromMedia(blogMediaById('oncehuman-session-5')),
  menuAimbot: fromMedia(blogMediaById('oncehuman-session-6'), 'Once Human aimbot settings menu screenshot'),
  menuMisc: fromMedia(blogMediaById('oncehuman-session-1')),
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
