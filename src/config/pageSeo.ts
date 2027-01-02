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
  '/': { title: 'Once Human Cheats for PC | ESP, Aim & Status', description: 'Compare Once Human cheats for PC, review listed features, and check current product status before you choose.' },
  '/products/oncehuman-cheats/': { title: 'Once Human Cheats | Buy PC Plans and Features', description: 'Compare Once Human cheats, PC plans, features, and separate tools. Review delivery and current status before checkout.' },
  '/products/oncehuman-cheats/lite/': { title: 'Once Human ESP Plan | Lite Features', description: 'See the Once Human Lite ESP options, display settings, and setup notes. Check current support before choosing this plan.' },
  '/products/oncehuman-cheats/pro/': { title: 'Once Human Pro Plan | Aim Options and ESP', description: 'Review the Once Human Pro aim options, ESP features, and Windows setup notes. Check the current status before upgrading.' },
  '/products/oncehuman-cheats/unlock-all/': { title: 'Once Human Skin Preview | Tool Details', description: 'Learn how the Once Human skin preview works, what stays on your screen, and which limits to check before use.' },
  '/products/oncehuman-cheats/hwid-spoofer/': { title: 'Once Human HWID Tool | Setup and Limits', description: 'Review the Once Human HWID tool, device checks, and setup steps. Learn its limits before deciding if it fits your case.' },
  '/products/oncehuman-cheats/ugc/': { title: 'Once Human Appeal Workspace | UGC Tool', description: 'Organize Once Human appeal notes, dates, and screenshots in one place. See what the UGC tool can and cannot do.' },
  '/products/oncehuman-cheats/utilities/': { title: 'Once Human Utility Guide | DMA, HWID and UGC', description: 'Compare Once Human DMA, HWID, and appeal tools. Check hardware needs and product details before choosing a utility.' },
  '/products/oncehuman-cheats/details/': { title: 'Buy Once Human Cheats | Prices and Delivery', description: 'Compare Once Human cheat prices, listed features, and delivery steps. Check product status before placing an order.' },
  '/features/': { title: 'Once Human Feature Menu Guide | ESP, Aim & Tools', description: 'See Once Human menu screenshots and plain guides to ESP, aim settings, stream tools, and utilities. Check what each option does before choosing.' },
  '/blog/': { title: 'Once Human Guides | Settings, Features & Updates', description: 'Browse Once Human guides about features, settings, PC setup, account limits, and what to check after a game update.' },
  '/compare-guides/': { title: 'Once Human Guide Finder | Browse Topics', description: 'Find a Once Human guide by topic, from PC settings and maps to product features, updates, and account questions.' },
  '/forum/': { title: 'Once Human Player Forum | Questions and Tips', description: 'Read Once Human player discussions about settings, overlays, team play, updates, and product setup questions.' },
  '/reviews/': { title: 'Once Human Product Reviews | Buyer Feedback', description: 'Read buyer feedback on Once Human setup, features, updates, and support. Browse reviews by product and rating.' },
  '/faq/': { title: 'Once Human FAQ | Plans, Setup and Account Limits', description: 'Get answers about Once Human plans, checkout, Windows setup, product status, and account limits before you decide.' },
  '/terms/': { title: 'Once Human Store Terms | Access and Refunds', description: 'Read the terms for Once Human digital access, delivery, refunds, and acceptable use before placing an order.' },
  '/about/': { title: 'About Once Human Guides and Support', description: 'Learn how this site shares Once Human product details, status updates, support options, and guide information.' },
  '/status/': { title: 'Once Human Cheats Status | Online and Updates', description: 'Check Once Human cheats status for online, updating, or offline notices. Review compatibility after each game update.' },
  '/support/': { title: 'Once Human Support | Orders and Setup Help', description: 'Get help with Once Human orders, access, or setup errors. Include your order ID and the exact message you saw.' },
  '/privacy/': { title: 'Privacy Policy | Site Data and Requests', description: 'See how this site handles analytics, support messages, and checkout data, and learn how to request data removal.' },
  '/404/': { title: 'Page Not Found | Once Human Site', description: 'This page is unavailable. Browse Once Human guides, check product status, or visit support for order help.' },
};

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Once Human Cheats | Aimbot, ESP & Loader Status',
    description:
      'Compare Once Human cheats for PC, review ESP and aim options, and check current product status before choosing a plan.',
    h1: 'Once Human Cheats for pc',
    h2: 'ESP, Soft Aim, Loot ESP & Spoofer',
  },
  '/products/oncehuman-cheats/': {
    title: 'Buy Cheats for Once Human | ESP, Pro & Utilities',
    description:
      'Shop Once Human cheats on Windows—compare Lite ESP, Pro aim assist and utilities. Confirm undetected status and delivery before checkout today.',
    h1: 'Buy Once Human Cheats',
    h2: 'ESP, Aim Features & Utilities',
  },
  '/products/oncehuman-cheats/lite/': {
    title: 'Buy Undetected Once Human ESP | Lite Tier',
    description:
      'Review Once Human player ESP, display options, and current product status. Check compatibility and product details before choosing an option.',
    h1: 'Once Human ESP Cheats for PC',
  },
  '/products/oncehuman-cheats/pro/': {
    title: 'Once Human Pro Cheats | Aim Assist & ESP',
    description:
      'Once Human Pro adds aim assist, triggerbot options and ESP on PC. Review modules, Windows setup and loader status before you upgrade from Lite.',
    h1: 'Once Human Pro Cheats: Aim Assist & ESP',
  },
  '/products/oncehuman-cheats/unlock-all/': {
    title: 'Once Human Skin Changer | Local Preview Tool',
    description:
      'Preview Once Human skins locally. Learn what appears on your screen, what others see, and the skin changer limits.',
    h1: 'Once Human Skin Changer',
  },
  '/products/oncehuman-cheats/hwid-spoofer/': {
    title: 'Once Human HWID Spoofer | Device Ban Guide',
    description:
      'Understand device restrictions and what an HWID spoofer claims to change. Review compatibility, setup, and account limits before choosing a product.',
    h1: 'Once Human HWID Spoofer for Hardware Bans',
  },
  '/products/oncehuman-cheats/ugc/': {
    title: 'Once Human Ban Appeal Tools | UGC Recovery',
    description:
      'Draft Once Human ban appeals with timelines, screenshots & notes. UGC recovery tools organize evidence—they do not promise a platform unban.',
    h1: 'Once Human Ban Appeal & Account Recovery',
  },
  '/products/oncehuman-cheats/utilities/': {
    title: 'Once Human DMA Setup & Requirements | Utilities',
    description:
      'Compare Once Human DMA with a spoofer or appeal tool. DMA needs a second PC and compatible hardware; confirm your setup before checkout.',
    h1: 'Once Human Cheat Utilities: Spoofer & Recovery',
  },
  '/products/oncehuman-cheats/details/': {
    title: 'Once Human Cheats Pricing | Plans & Delivery',
    description:
      'Compare Once Human plans, pricing, delivery, and listed features. Check product status before placing an order.',
    h1: 'Once Human Cheats Pricing & Checkout',
    h2: 'Modules included & secure delivery',
  },
  '/features/': {
    title: 'Once Human Features | ESP, Aim, and Utilities',
    description: 'Explore listed Once Human ESP, aim, radar, stream-proof, and utility features. Open each page for its published options and limits.',
    h1: 'Once Human feature guide',
    h2: 'Screenshots, listed options, and product details',
  },
  '/blog/': {
    title: 'Once Human Cheat Guides | ESP, Aimbot & Setup',
    description:
      'Expert Once Human guides—world ESP, triggerbot tuning, loot filters, HWID recovery & patch-day checks for Windows PC. Deep docs, one topic each.',
    h1: 'Once Human cheats Guides',
    h2: 'ESP, aim features & patch-day setup',
  },
  '/compare-guides/': {
    title: 'Once Human Compare Guides | Browse All Topics',
    description: 'Browse Once Human guides by topic, with clear descriptions and direct links for settings, aim, maps, updates, and setup.',
    h1: 'Compare guides and find your next answer',
    h2: 'Browse every guide by topic',
  },
  '/forum/': {
    title: 'Once Human Forum | ESP, Aim & Loader Help',
    description:
      'Ask buyers about Once Human ESP layouts, aim modules, post-patch pauses & spoofer setup. Forum threads link to official guides and live status.',
    h1: 'Once Human Forum',
    h2: 'Gameplay Discussions & Support',
  },
  '/reviews/': {
    title: 'Once Human Reviews | Verified Buyer Feedback',
    description:
      'Read Once Human reviews on loader setup, ESP clarity, aim tuning & support after patches. Filter by Lite, Pro, utilities, rating, or date.',
    h1: 'Once Human Reviews',
    h2: 'Buyer ratings and feedback',
  },
  '/faq/': {
    title: 'Once Human Cheats FAQ | Tiers & Ban Risk',
    description:
      'Once Human cheats FAQ—checkout, Windows specs, HWID vs account bans & when to pause after patches. Read before you pay.',
    h1: 'Once Human Cheats FAQ',
    h2: 'Setup, loader & recovery',
  },
  '/terms/': {
    title: 'Terms of Sale | Once Human Cheats Store',
    description:
      'Terms for Once Human cheat licenses—digital delivery, refunds, acceptable use & chargebacks. Review before checkout on cheatsoncehuman.org.',
    h1: 'Once Human Cheats Terms of Sale',
  },
  '/about/': {
    title: 'About cheatsoncehuman.org | Once Human Store',
    description:
      'Who runs cheatsoncehuman.org—Once Human product guides, loader status policy, support channels & how we write honest compatibility copy.',
    h1: 'About Buy Once Human Cheats',
  },
  '/status/': {
    title: 'Once Human Cheat Status | Loader & Undetected',
    description:
      'Check current Once Human product status, including Online, Updating, or Offline notices. Review compatibility after game updates before use.',
    h1: 'Once Human Cheats Loader Status',
  },
  '/support/': {
    title: 'Once Human Support | Loader & Checkout Help',
    description:
      'Get help with Once Human orders, loader access, and setup errors. Include your order ID, game version, and exact error text.',
    h1: 'Once Human Cheats Support',
    h2: 'Loader, checkout & setup help',
  },
  '/privacy/': {
    title: 'Privacy Policy | cheatsoncehuman.org',
    description:
      'Privacy policy for cheatsoncehuman.org—analytics, support tickets & checkout partner data. See what we collect and how to request deletion.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | Once Human Cheats',
    description:
      'That Once Human URL is missing. Return home for cheats & ESP, open guides, check loader status, or contact support for checkout help.',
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
