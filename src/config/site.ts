export const SITE_DOMAIN = 'cheatsoncehuman.org';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** Site logo for the footer, browser icon, and player discussion areas. */
export const SITE_LOGO = 'https://i.ibb.co/4RGhLtf1/4d78f568-5e55-4bdb-9332-02c1f06841d0.webp';
/** Keep the existing navbar logo unchanged. */
export const SITE_MARK_IMAGE = 'https://i.ibb.co/FMFXHNL/b08d675c-f509-47ab-ad9b-9a1b1e3b7ef2.webp';
/** Forum sidebar mark */
export const FORUM_LOGO = SITE_LOGO;
export const PRODUCT_BASE = '/products/oncehuman-cheats/';
export const TITLE_PREFIX = 'Once Human Cheats';
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Discord invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';
