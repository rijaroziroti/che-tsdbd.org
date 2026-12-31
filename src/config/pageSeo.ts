/** Unique search titles, descriptions (150 chars max), and visible headings by route. */
export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  h2?: string;
}

export const META_DESC_MAX = 150;

/** Curated search snippets for each primary site page. Descriptions stay under 150 characters. */
const PAGE_SEARCH_META: Record<string, Pick<PageSeoEntry, 'title' | 'description'>> = {
  '/': { title: 'Dead by Daylight Cheats | Aimbot, ESP & Loader Status', description: 'Compare Dead by Daylight cheats for PC, review ESP and aim features, and check loader status before choosing a plan.' },
  '/products/dbd-cheats/': { title: 'Dead by Daylight Cheats for PC | Plans and Features', description: 'Compare Dead by Daylight cheat plans, features, and utilities. Check current availability before checkout.' },
  '/products/dbd-cheats/lite/': { title: 'Dead by Daylight ESP | Lite Plan Details', description: 'See Lite ESP features for Dead by Daylight, review setup requirements, and check the latest product status.' },
  '/products/dbd-cheats/pro/': { title: 'Dead by Daylight Pro | Aim Features and ESP', description: 'Review Pro aim options, ESP features, and setup details for Dead by Daylight before upgrading.' },
  '/products/dbd-cheats/unlock-all/': { title: 'Dead by Daylight Skin Changer | Local Preview', description: 'Learn how the Dead by Daylight skin preview works, what stays local, and what appears to other players.' },
  '/products/dbd-cheats/hwid-spoofer/': { title: 'Dead by Daylight HWID Spoofer | Setup and Limits', description: 'Review HWID spoofer setup, device compatibility, and account limits before choosing this Dead by Daylight utility.' },
  '/products/dbd-cheats/ugc/': { title: 'Dead by Daylight UGC | Appeal Organization Tool', description: 'Organize Dead by Daylight appeal notes, screenshots, and timelines. See what UGC can and cannot do.' },
  '/products/dbd-cheats/utilities/': { title: 'Dead by Daylight Utilities | DMA, HWID, and UGC', description: 'Compare Dead by Daylight DMA, HWID, and UGC tools. Check hardware needs and product details.' },
  '/products/dbd-cheats/details/': { title: 'Dead by Daylight Cheats | Pricing and Delivery', description: 'Review Dead by Daylight plan features, pricing, and portal delivery. Check status before ordering.' },
  '/features/': { title: 'Dead by Daylight Features | ESP, Aim, and Utilities', description: 'Explore listed Dead by Daylight ESP, aim, radar, stream-proof, and utility features. Open each page for its published options and limits.' },
  '/blog/': { title: 'Dead by Daylight Guides | ESP, Setup, and Updates', description: 'Browse Dead by Daylight guides on ESP, settings, setup, account restrictions, and game updates.' },
  '/compare-guides/': { title: 'Dead by Daylight Guides by Topic | Compare Advice', description: 'Find Dead by Daylight guides for settings, ESP, product features, account safety, and patch-day checks.' },
  '/forum/': { title: 'Dead by Daylight Forum | Player Discussions', description: 'Read player discussions about Dead by Daylight settings, overlays, updates, and product setup.' },
  '/reviews/': { title: 'Dead by Daylight Reviews | Buyer Experiences', description: 'Read buyer feedback about Dead by Daylight products, setup, features, and support.' },
  '/faq/': { title: 'Dead by Daylight Cheats FAQ | Setup and Plans', description: 'Get answers about Dead by Daylight plans, checkout, Windows setup, product status, and account limits.' },
  '/terms/': { title: 'Dead by Daylight Cheats | Terms of Sale', description: 'Read the terms for Dead by Daylight product access, digital delivery, refunds, and acceptable use.' },
  '/about/': { title: 'About cheatsdbd.org | Dead by Daylight Guides', description: 'Learn how cheatsdbd.org handles Dead by Daylight guides, status updates, and customer support.' },
  '/status/': { title: 'Dead by Daylight Loader Status | Live Updates', description: 'Check Dead by Daylight product availability and see whether a loader is online, updating, or offline.' },
  '/support/': { title: 'Dead by Daylight Support | Orders and Setup', description: 'Get help with Dead by Daylight orders, loader access, and setup errors. Include your order ID.' },
  '/privacy/': { title: 'cheatsdbd.org Privacy Policy | Data and Requests', description: 'See how cheatsdbd.org handles analytics, support messages, and checkout data, and how to request removal.' },
  '/404/': { title: 'Page Not Found | cheatsdbd.org', description: 'That page is unavailable. Visit Dead by Daylight products, browse guides, check status, or contact support.' },
};

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Dead by Daylight Cheats | Aimbot, ESP & Loader Status',
    description:
      'Compare Dead by Daylight cheats for PC, review ESP and aim options, and check current product status before choosing a plan.',
    h1: 'Dead by Daylight Cheats for pc',
    h2: 'ESP, Soft Aim, Loot ESP & Spoofer',
  },
  '/products/dbd-cheats/': {
    title: 'Buy Cheats for Dead by Daylight | ESP, Pro & Utilities',
    description:
      'Shop Dead by Daylight cheats on Windows—compare Lite ESP, Pro aim assist and utilities. Confirm undetected status and delivery before checkout today.',
    h1: 'Buy Dead by Daylight Cheats',
    h2: 'ESP, Aim Features & Utilities',
  },
  '/products/dbd-cheats/lite/': {
    title: 'Buy Undetected Dead by Daylight ESP | Lite Tier',
    description:
      'Review Dead by Daylight player ESP, display options, and current product status. Check compatibility and product details before choosing an option.',
    h1: 'Dead by Daylight ESP Cheats for PC',
  },
  '/products/dbd-cheats/pro/': {
    title: 'Dead by Daylight Pro Cheats | Aim Assist & ESP',
    description:
      'Dead by Daylight Pro adds aim assist, triggerbot options and ESP on PC. Review modules, Windows setup and loader status before you upgrade from Lite.',
    h1: 'Dead by Daylight Pro Cheats: Aim Assist & ESP',
  },
  '/products/dbd-cheats/unlock-all/': {
    title: 'Dead by Daylight Skin Changer | Local Preview Tool',
    description:
      'Preview Dead by Daylight skins locally. Learn what appears on your screen, what others see, and the skin changer limits.',
    h1: 'Dead by Daylight Skin Changer',
  },
  '/products/dbd-cheats/hwid-spoofer/': {
    title: 'Dead by Daylight HWID Spoofer | Device Ban Guide',
    description:
      'Understand device restrictions and what an HWID spoofer claims to change. Review compatibility, setup, and account limits before choosing a product.',
    h1: 'Dead by Daylight HWID Spoofer for Hardware Bans',
  },
  '/products/dbd-cheats/ugc/': {
    title: 'Dead by Daylight Ban Appeal Tools | UGC Recovery',
    description:
      'Draft Dead by Daylight ban appeals with timelines, screenshots & notes. UGC recovery tools organize evidence—they do not promise a platform unban.',
    h1: 'Dead by Daylight Ban Appeal & Account Recovery',
  },
  '/products/dbd-cheats/utilities/': {
    title: 'Dead by Daylight DMA Setup & Requirements | Utilities',
    description:
      'Compare Dead by Daylight DMA with a spoofer or appeal tool. DMA needs a second PC and compatible hardware; confirm your setup before checkout.',
    h1: 'Dead by Daylight Cheat Utilities: Spoofer & Recovery',
  },
  '/products/dbd-cheats/details/': {
    title: 'Dead by Daylight Cheats Pricing | Plans & Delivery',
    description:
      'Compare Dead by Daylight plans, pricing, delivery, and listed features. Check product status before placing an order.',
    h1: 'Dead by Daylight Cheats Pricing & Checkout',
    h2: 'Modules included & secure delivery',
  },
  '/features/': {
    title: 'Dead by Daylight Features | ESP, Aim, and Utilities',
    description: 'Explore listed Dead by Daylight ESP, aim, radar, stream-proof, and utility features. Open each page for its published options and limits.',
    h1: 'Dead by Daylight feature guide',
    h2: 'Screenshots, listed options, and product details',
  },
  '/blog/': {
    title: 'Dead by Daylight Cheat Guides | ESP, Aimbot & Setup',
    description:
      'Expert Dead by Daylight guides—world ESP, triggerbot tuning, loot filters, HWID recovery & patch-day checks for Windows PC. Deep docs, one topic each.',
    h1: 'Dead by Daylight cheats Guides',
    h2: 'ESP, aim features & patch-day setup',
  },
  '/compare-guides/': {
    title: 'Dead by Daylight Compare Guides | Browse All Topics',
    description: 'Browse Dead by Daylight guides by topic, with clear descriptions and direct links for settings, aim, maps, updates, and setup.',
    h1: 'Compare guides and find your next answer',
    h2: 'Browse every guide by topic',
  },
  '/forum/': {
    title: 'Dead by Daylight Forum | ESP, Aim & Loader Help',
    description:
      'Ask buyers about Dead by Daylight ESP layouts, aim modules, post-patch pauses & spoofer setup. Forum threads link to official guides and live status.',
    h1: 'Dead by Daylight Forum',
    h2: 'Gameplay Discussions & Support',
  },
  '/reviews/': {
    title: 'Dead by Daylight Reviews | Verified Buyer Feedback',
    description:
      'Read Dead by Daylight reviews on loader setup, ESP clarity, aim tuning & support after patches. Filter by Lite, Pro, utilities, rating, or date.',
    h1: 'Dead by Daylight Reviews',
    h2: 'Buyer ratings and feedback',
  },
  '/faq/': {
    title: 'Dead by Daylight Cheats FAQ | Tiers & Ban Risk',
    description:
      'Dead by Daylight cheats FAQ—checkout, Windows specs, HWID vs account bans & when to pause after patches. Read before you pay.',
    h1: 'Dead by Daylight Cheats FAQ',
    h2: 'Setup, loader & recovery',
  },
  '/terms/': {
    title: 'Terms of Sale | Dead by Daylight Cheats Store',
    description:
      'Terms for Dead by Daylight cheat licenses—digital delivery, refunds, acceptable use & chargebacks. Review before checkout on cheatsdbd.org.',
    h1: 'Dead by Daylight Cheats Terms of Sale',
  },
  '/about/': {
    title: 'About cheatsdbd.org | Dead by Daylight Store',
    description:
      'Who runs cheatsdbd.org—Dead by Daylight product guides, loader status policy, support channels & how we write honest compatibility copy.',
    h1: 'About Buy Dead by Daylight Cheats',
  },
  '/status/': {
    title: 'Dead by Daylight Cheat Status | Loader & Undetected',
    description:
      'Check current Dead by Daylight product status, including Online, Updating, or Offline notices. Review compatibility after game updates before use.',
    h1: 'Dead by Daylight Cheats Loader Status',
  },
  '/support/': {
    title: 'Dead by Daylight Support | Loader & Checkout Help',
    description:
      'Get help with Dead by Daylight orders, loader access, and setup errors. Include your order ID, game version, and exact error text.',
    h1: 'Dead by Daylight Cheats Support',
    h2: 'Loader, checkout & setup help',
  },
  '/privacy/': {
    title: 'Privacy Policy | cheatsdbd.org',
    description:
      'Privacy policy for cheatsdbd.org—analytics, support tickets & checkout partner data. See what we collect and how to request deletion.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | Dead by Daylight Cheats',
    description:
      'That Dead by Daylight URL is missing. Return home for cheats & ESP, open guides, check loader status, or contact support for checkout help.',
    h1: 'Page not found',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  const path = normalizeSeoPath(pathname);
  const entry = PAGE_SEO[path];
  const searchMeta = PAGE_SEARCH_META[path];
  return entry && searchMeta ? { ...entry, ...searchMeta } : entry;
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}
