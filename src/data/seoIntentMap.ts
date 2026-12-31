/**
 * One primary URL per search intent — use on hub pages and internal linking.
 * Secondary URLs support the primary; long-tail supporting blogs stay indexable with self-canonicals.
 */
export interface SeoIntentRow {
  intent: string;
  primaryPath: string;
  primaryLabel: string;
  secondary: { path: string; label: string }[];
  rule: string;
}

export const SEO_INTENT_MAP: SeoIntentRow[] = [
  {
    intent: 'Buy / transactional Dead by Daylight cheats',
    primaryPath: '/products/dbd-cheats/',
    primaryLabel: 'Products hub',
    secondary: [
      { path: '/products/dbd-cheats/pro/', label: 'Pro aim assist' },
      { path: '/products/dbd-cheats/lite/', label: 'Buy undetected ESP (Lite)' },
      { path: '/blog/buy-guide/', label: 'Buy cheats for Dead by Daylight' },
      { path: '/status/', label: 'Dead by Daylight cheat status' },
    ],
    rule: 'Money intent → hub or tier page; always check status before checkout.',
  },
  {
    intent: 'Dead by Daylight hacks (synonym for cheats)',
    primaryPath: '/blog/what-are-dbd-cheats/',
    primaryLabel: 'Cheats & hacks explained',
    secondary: [
      { path: '/', label: 'Home' },
      { path: '/products/dbd-cheats/', label: 'Products hub' },
    ],
    rule: 'Hacks queries → education page; checkout on products hub.',
  },
  {
    intent: 'Cheats for Dead by Daylight / buy undetected ESP',
    primaryPath: '/products/dbd-cheats/lite/',
    primaryLabel: 'Lite ESP tier',
    secondary: [
      { path: '/blog/buy-guide/', label: 'Buy guide' },
      { path: '/blog/esp/', label: 'ESP setup' },
      { path: '/status/', label: 'Status' },
    ],
    rule: 'ESP buy intent → Lite; confirm Online before payment.',
  },
  {
    intent: 'Safe / status / ban risk',
    primaryPath: '/blog/are-dbd-cheats-safe/',
    primaryLabel: 'Are Dead by Daylight cheats safe?',
    secondary: [
      { path: '/status/', label: 'status page' },
      { path: '/blog/patch-day/', label: 'Patch day' },
    ],
    rule: 'Safety hub is primary; undetected / anti-cheat keyword posts are separate indexable support URLs.',
  },
  {
    intent: 'HWID / hardware ban recovery',
    primaryPath: '/products/dbd-cheats/hwid-spoofer/',
    primaryLabel: 'HWID Spoofer product',
    secondary: [
      { path: '/blog/hwid/', label: 'HWID setup guide' },
      { path: '/products/dbd-cheats/utilities/', label: 'Utilities hub' },
    ],
    rule: 'Commercial HWID queries → product; how-to → blog.',
  },
  {
    intent: 'Account / UGC recovery',
    primaryPath: '/products/dbd-cheats/ugc/',
    primaryLabel: 'UGC product',
    secondary: [{ path: '/products/dbd-cheats/utilities/', label: 'Utilities hub' }],
    rule: 'UGC buy intent stays on UGC.',
  },
  {
    intent: 'Triggerbot / aim assist / combat modules',
    primaryPath: '/blog/aimbot/',
    primaryLabel: 'Aim assist & triggerbot guide',
    secondary: [
      { path: '/blog/recoil/', label: 'No recoil tuning' },
      { path: '/blog/fov/', label: 'Aim FOV' },
      { path: '/products/dbd-cheats/pro/', label: 'Pro tier' },
    ],
    rule: 'Silent/magic bullet URL is noindex → /blog/aimbot/; deep tuning stays on aimbot guide.',
  },
  {
    intent: 'World ESP / skeleton / drone / Dead by Daylight machine ESP',
    primaryPath: '/blog/esp/',
    primaryLabel: 'ESP & world markers guide',
    secondary: [
      { path: '/blog/loot/', label: 'Loot ESP guide' },
      { path: '/blog/map-overlay/', label: '2D radar' },
      { path: '/products/dbd-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Buy-ESP support URL is noindex → /blog/esp/; setup depth stays on ESP guide.',
  },
  {
    intent: 'Dead by Daylight loot ESP',
    primaryPath: '/blog/loot/',
    primaryLabel: 'Loot ESP guide',
    secondary: [
      { path: '/blog/esp/', label: 'Player & world ESP' },
      { path: '/products/dbd-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Container loot intent → loot guide; players → esp guide.',
  },
  {
    intent: 'No recoil / weapon handling',
    primaryPath: '/blog/recoil/',
    primaryLabel: 'Recoil & combat tuning',
    secondary: [{ path: '/blog/aimbot/', label: 'Aim assist' }],
    rule: 'No recoil phrases → recoil guide; confirm module names on Pro listing.',
  },
  {
    intent: 'Private external cheat / DMA Dead by Daylight',
    primaryPath: '/blog/external/',
    primaryLabel: 'External loader guide',
    secondary: [
      { path: '/products/dbd-cheats/utilities/', label: 'DMA utilities' },
      { path: '/blog/features/', label: 'Feature checklist' },
    ],
    rule: 'Generic DMA education only—no third-party brand landing pages.',
  },
  {
    intent: 'Dead by Daylight map awareness and overlay options',
    primaryPath: '/blog/are-dbd-cheats-safe/',
    primaryLabel: 'Dead by Daylight map overlay guide',
    secondary: [
      { path: '/blog/dbd-patch-day-checklist/', label: 'Inventory Guide: Gear and Items' },
      { path: '/blog/map-overlay/', label: 'Map and radar guide' },
    ],
    rule: 'Use the map overlay guide for documented display options and compatibility checks.',
  },
  {
    intent: 'Dead by Daylight survivor teamwork',
    primaryPath: '/blog/runner-roles/',
    primaryLabel: 'Survivor teamwork guide',
    secondary: [
      { path: '/products/dbd-cheats/', label: 'Products hub' },
      { path: '/blog/dbd-cheats-missions-squad/', label: 'Squad run planning' },
    ],
    rule: 'Cover survivor communication and teamwork without attributing unsupported abilities.',
  },
  {
    intent: 'Loader status / patch day',
    primaryPath: '/status/',
    primaryLabel: 'status page',
    secondary: [
      { path: '/blog/patch-day/', label: 'Patch-day checklist' },
      { path: '/blog/dbd-patch-day-checklist/', label: 'Inventory Guide: Gear and Items' },
    ],
    rule: 'Use the status page for availability and the inventory guide for loadout planning.',
  },
  {
    intent: '2D radar / map overlay',
    primaryPath: '/blog/map-overlay/',
    primaryLabel: '2D radar guide',
    secondary: [
      { path: '/blog/esp/', label: 'Player ESP' },
      { path: '/products/dbd-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Map overlay intent stays on map-overlay guide.',
  },
  {
    intent: 'Buy Pro aim assist / product details',
    primaryPath: '/blog/buy-dbd-combat-assist-ranked/',
    primaryLabel: 'Buy Pro aim assist guide',
    secondary: [
      { path: '/blog/dbd-combat-assist-esp-explained/', label: 'Aim assist & ESP tuning' },
      { path: '/blog/loot/', label: 'Product guide' },
    ],
    rule: 'High-intent buyers → Official server checkout guide; tune on combat assist article.',
  },
  {
    intent: 'Free Dead by Daylight cheat download safety',
    primaryPath: '/blog/free/',
    primaryLabel: 'Free download safety guide',
    secondary: [
      { path: '/blog/dbd-patch-day-checklist/', label: 'Inventory and gear guide' },
      { path: '/blog/loot/', label: 'Feature guide' },
    ],
    rule: 'Explain safe download habits and how to check current product claims.',
  },
];
