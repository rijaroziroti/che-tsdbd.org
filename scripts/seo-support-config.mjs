/**
 * Supporting blog slugs (noindex → primary canonical) + thin forum mirrors.
 * Keep in sync with src/config/blogSeoIndex.ts
 */
export const BLOG_SUPPORT_CANONICAL = [
  { slug: 'elite', canonical: '/blog/features/' },
  { slug: 'buy-dbd-combat-assist-ranked', canonical: '/blog/buy-guide/' },
  { slug: 'undetected-dbd-cheats', canonical: '/blog/are-dbd-cheats-safe/' },
  { slug: 'dbd-combat-assist-silent-magic-bullet', canonical: '/blog/recoil/' },
  { slug: 'dbd-resources-aim', canonical: '/blog/recoil/' },
  { slug: 'dbd-esp-ESP', canonical: '/blog/esp/' },
  { slug: 'dbd-anti-cheat-undetected', canonical: '/blog/are-dbd-cheats-safe/' },
  { slug: 'roles', canonical: '/blog/runner-roles/' },
  { slug: 'vehicles', canonical: '/blog/map-overlay/' },
  { slug: 'cameras', canonical: '/blog/fov/' },
];

/** `@deprecated` use BLOG_SUPPORT_CANONICAL */
export const BLOG_SUPPORT_OF = BLOG_SUPPORT_CANONICAL;

/** Meta-refresh / noindex blog duplicates */
export const BLOG_REDIRECT_DUPLICATES = BLOG_SUPPORT_CANONICAL.map((r) => r.slug);

/** Thin forum stubs (`thinMirror` in forum data) — noindex, canonical to guide. */
export const FORUM_MIRROR_THREADS = [
  { slug: 'esp-include', canonical: '/blog/esp/' },
  { slug: 'esp-setup', canonical: '/blog/esp/' },
  { slug: 'fov-settings', canonical: '/blog/fov/' },
  { slug: 'aim-smooth', canonical: '/blog/aimbot/' },
  { slug: 'shot-timing-drill', canonical: '/blog/bones/' },
  { slug: 'elite-tools', canonical: '/blog/runner-roles/' },
  { slug: 'lite-pro', canonical: '/blog/runner-roles/' },
  { slug: 'skin-info', canonical: '/blog/skins/' },
  { slug: 'anti-cheat-init', canonical: '/blog/eac-error/' },
  { slug: 'ext-loader', canonical: '/blog/external/' },
  { slug: 'stream-check', canonical: '/blog/stream-proof/' },
  { slug: 'hwid-check', canonical: '/blog/hwid/' },
  { slug: 'pre-install', canonical: '/blog/features/' },
  { slug: 'choose-tier', canonical: '/blog/buy-guide/' },
];

/** Full forum discussions (indexable, self-canonical). */
export const FORUM_UNIQUE_THREADS = [
  'admin-official',
  'practice-console',
  'aim-drill-safe',
  'after-patch',
  'aim-modules',
  'aim-drill-host',
];
