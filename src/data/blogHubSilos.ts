/** Topic hubs on /blog/ — one primary link per silo (no duplicate hrefs). */
export interface BlogHubSilo {
  id: string;
  title: string;
  links: { href: string; label: string }[];
}

export const BLOG_HUB_SILOS: BlogHubSilo[] = [
  {
    id: 'buy',
    title: 'Buy & checkout',
    links: [
      { href: '/blog/buy-guide/', label: 'Subscription worth it?' },
      { href: '/blog/runner-roles/', label: 'Survivor teamwork guide' },
      { href: '/blog/free/', label: 'Free download safety guide' },
      { href: '/products/dbd-cheats/', label: 'Products hub' },
      { href: '/status/', label: 'Loader status' },
      { href: '/blog/use-codes/', label: 'After checkout setup' },
    ],
  },
  {
    id: 'combat',
    title: 'Combat & route planning',
    links: [
      { href: '/blog/esp/', label: 'map awareness' },
      { href: '/blog/aimbot/', label: 'Shot assistance' },
      { href: '/blog/dbd-combat-assist-esp-explained/', label: 'Aim assist and ESP guide' },
      { href: '/blog/map-overlay/', label: 'Radar and map overlay' },
      { href: '/blog/dbd-patch-day-checklist/', label: 'Inventory Guide: Gear and Items' },
      { href: '/products/dbd-cheats/lite/', label: 'Buy Lite' },
      { href: '/products/dbd-cheats/pro/', label: 'Buy Pro' },
    ],
  },
  {
    id: 'routes',
    title: 'Map and product status',
    links: [
      { href: '/blog/are-dbd-cheats-safe/', label: 'Account risk and safety' },
      { href: '/blog/patch-day/', label: 'Status after updates' },
      { href: '/status/', label: 'Loader status' },
      { href: '/blog/eac-error/', label: 'anti-cheat errors' },
    ],
  },
  {
    id: 'recovery',
    title: 'HWID & accounts',
    links: [
      { href: '/blog/hwid/', label: 'HWID guide' },
      { href: '/products/dbd-cheats/hwid-spoofer/', label: 'HWID spoofer' },
      { href: '/products/dbd-cheats/ugc/', label: 'UGC appeals' },
      { href: '/blog/dbd-accounts/', label: 'Accounts after ban' },
    ],
  },
];
