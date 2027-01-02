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
      { href: '/blog/runner-roles/', label: 'players teamwork guide' },
      { href: '/blog/free/', label: 'Free download features and settings guide' },
      { href: '/products/oncehuman-cheats/', label: 'Products hub' },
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
      { href: '/blog/oncehuman-combat-assist-esp-explained/', label: 'Aim assist and ESP guide' },
      { href: '/blog/map-overlay/', label: 'Radar and map overlay' },
      { href: '/blog/oncehuman-patch-day-checklist/', label: 'Inventory Guide: Gear and Items' },
      { href: '/products/oncehuman-cheats/lite/', label: 'Buy Lite' },
      { href: '/products/oncehuman-cheats/pro/', label: 'Buy Pro' },
    ],
  },
  {
    id: 'routes',
    title: 'Map and product status',
    links: [
      { href: '/blog/once-human-guide-features-settings-overview/', label: 'Features, settings and overview' },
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
      { href: '/products/oncehuman-cheats/hwid-spoofer/', label: 'HWID spoofer' },
      { href: '/products/oncehuman-cheats/ugc/', label: 'UGC appeals' },
      { href: '/blog/oncehuman-accounts/', label: 'Accounts after ban' },
    ],
  },
];
