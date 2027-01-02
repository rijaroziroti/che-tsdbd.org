/**
 * Thin or supporting blog URLs: noindex + canonical to the primary guide (avoids cannibalization).
 */
export const BLOG_CANONICAL_ALIASES: Record<string, string> = {
  'buy-oncehuman-combat-assist-ranked': '/blog/buy-guide/',
  'oncehuman-combat-assist-silent-magic-bullet': '/blog/recoil/',
  'oncehuman-resources-aim': '/blog/recoil/',
  'oncehuman-esp-ESP': '/blog/esp/',
  roles: '/blog/runner-roles/',
  vehicles: '/blog/map-overlay/',
  cameras: '/blog/fov/',
};

function normalizeBlogPath(path: string): string {
  let p = path.trim();
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  return p;
}

/** Canonical target when this slug should not compete in the index; undefined = self-canonical indexable. */
export function getBlogCanonicalPolicy(slug: string, supportOf?: string): string | undefined {
  const alias = BLOG_CANONICAL_ALIASES[slug];
  if (alias) return alias;
  if (supportOf?.trim()) return normalizeBlogPath(supportOf);
  return undefined;
}

export function isBlogSeoAlias(slug: string, supportOf?: string): boolean {
  return Boolean(getBlogCanonicalPolicy(slug, supportOf));
}
