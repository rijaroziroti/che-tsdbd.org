/**
 * Unique meta titles & descriptions (≤150 chars) for each blog article.
 * On-page H1 stays `post.title`; meta title can differ for SERP fit.
 */
export interface BlogPostMeta {
  title: string;
  description: string;
}

export const BLOG_POST_META: Record<string, BlogPostMeta> = {
  'what-are-dbd-cheats': {
    title: 'Dead by Daylight Cheats & Hacks Explained | PC Loaders',
    description:
      'Dead by Daylight cheats vs. hacks: learn about PC ESP, aim options, account risk, and what to check before choosing a product.',
  },
  'dbd-combat-assist-esp-explained': {
    title: 'Dead by Daylight Cheats Guide | ESP & Aim Assist',
    description:
      'Understand Dead by Daylight player ESP, aim assist, FOV and smoothing. Compare settings for close-range matches and confirm current feature support.',
  },
  'undetected-dbd-cheats': {
    title: 'Dead by Daylight Cheat Status After Game Updates',
    description:
      'Check current Dead by Daylight product status after game updates. Review compatibility notices before use.',
  },
  'dbd-cheats-missions-squad': {
    title: 'Dead by Daylight ESP Presets | Squad and Solo Play',
    description:
      'Compare ESP distance, teammate markers and radar settings for squad and solo Dead by Daylight matches without an overcrowded screen.',
  },
  'are-dbd-cheats-safe': {
    title: 'Are Dead by Daylight Cheats Safe? Risks and Limits',
    description: 'Understand account risks, product limits, and what status labels mean before deciding whether to use third-party tools.',
  },
  'cheat-codes': {
    title: 'Dead by Daylight Cheat Codes vs Real Hacks Online',
    description:
      'Why admin console codes fail on live Dead by Daylight—what private ESP & external loaders change on PC when you buy maintained cheat software.',
  },
  'console-tips': {
    title: 'Dead by Daylight PC Setup vs Live Match Cheats',
    description:
      'Legit graphics, FPS & controls vs Dead by Daylight cheats on PC—when a private loader with ESP beats offline tricks and ToS-safe practice only.',
  },
  'use-codes': {
    title: 'Activate Dead by Daylight Cheats After Checkout',
    description:
      'Portal login, loader download & first-session checks after you buy Dead by Daylight cheats—preset saves without sketchy Discord build links.',
  },
  features: {
    title: 'Dead by Daylight Features | ESP and Aim Options',
    description:
      'Review Dead by Daylight ESP, aim options, stream-proof features, and utilities. Compare what each plan lists before checkout.',
  },
  'console-cmds': {
    title: 'Dead by Daylight Admin Commands vs Paid Cheats',
    description:
      'Admin tools on private hosts are not live Dead by Daylight cheats—why buyers choose external ESP loaders with portal updates instead of console lists.',
  },
  'runner-roles': {
    title: 'Dead by Daylight Survivor Teamwork Guide',
    description: 'Simple ways survivors can share information, coordinate rescues, and work together on objectives in Dead by Daylight.',
  },
  elite: {
    title: 'Dead by Daylight Fight Timing | Push, Hold, or Reset',
    description:
      'Legacy Elite URLs now point to Lite ESP & Pro aim assist. Compare tiers and checkout when loader status shows Online on cheatsdbd.org.',
  },
  aimbot: {
    title: 'Dead by Daylight Aim Assist | FOV and Soft Aim',
    description:
      'Review Dead by Daylight soft aim, FOV, and smoothing. Check which aim options the current plan actually includes.',
  },
  esp: {
    title: 'Dead by Daylight Player ESP | Markers and Visibility',
    description:
      'Review Dead by Daylight player ESP boxes, names, distance, and listed visibility options. Confirm available modules before purchase.',
  },
  fov: {
    title: 'Dead by Daylight Aim Assist FOV | Natural Circles',
    description:
      'Separate camera FOV from aim-assist target range. Learn how view settings and overlay scale affect Dead by Daylight visibility.',
  },
  skins: {
    title: 'Dead by Daylight Skin Changer Guide | Local Preview',
    description:
      'Dead by Daylight skin preview basics—what skin changer shows on your PC vs what other players see online, plus stream recording caveats.',
  },
  'patch-day': {
    title: 'Dead by Daylight Patch Day Checklist | Loader Pause',
    description:
      'Patch-day checklist—check loader status, wait for rebuilds & pause cheats after Dead by Daylight or anti-cheat updates before you queue again.',
  },
  hwid: {
    title: 'Dead by Daylight HWID Spoofer | Device Ban Guide',
    description:
      'Understand device restrictions and what an HWID spoofer claims to change. Review compatibility and setup before choosing a product.',
  },
  'buy-guide': {
    title: 'Buy Cheats for Dead by Daylight | Undetected ESP Guide',
    description:
      'Buy cheats for Dead by Daylight & buy undetected Dead by Daylight ESP—product details, portal delivery, status checks, and renewal tips.',
  },
  bones: {
    title: 'Dead by Daylight Aim Target Selection | Pro Options',
    description:
      'Compare target selection, FOV, and smoothing settings listed for Dead by Daylight Pro. Verify current options before checkout.',
  },
  'anti-cheat-error': {
    title: 'Dead by Daylight anti-cheat Error | Fix or HWID Ban',
    description:
      'anti-cheat startup errors vs HWID bans on Dead by Daylight—verify game files, repair the service & when to buy spoofer or UGC instead of mod menus.',
  },
  external: {
    title: 'Dead by Daylight DMA Setup | Hardware Requirements',
    description:
      'A Dead by Daylight DMA setup uses a second PC and compatible DMA hardware. Compare it with a single-PC loader and confirm your system before checkout.',
  },
  'stream-proof': {
    title: 'Dead by Daylight Stream Proof ESP | OBS Safe',
    description:
      'Hide Dead by Daylight ESP from OBS & capture cards—toggle tests, what still shows on stream & creator-friendly presets for private cheats.',
  },
  'map-overlay': {
    title: 'Dead by Daylight Radar | Map Overlay and Display',
    description:
      'Review Dead by Daylight radar and map-overlay options, including listed player markers and display controls. Check current availability.',
  },
  loot: {
    title: 'Dead by Daylight Loot Alerts | Published Feature Details',
    description:
      'Review loot alerts mentioned for Dead by Daylight and check which filters or range settings the current product listing publishes.',
  },
  vehicles: {
    title: 'Dead by Daylight ESP Boxes | Colors and Markers',
    description:
      'Compare player boxes, names, distance labels, and colors in Dead by Daylight ESP. Check which markers the current product lists.',
  },
  cameras: {
    title: 'Dead by Daylight ESP and Radar Display Settings',
    description:
      'Review Dead by Daylight ESP distance, radar, and display options. Confirm which settings are available in the current product build.',
  },
  recoil: {
    title: 'Dead by Daylight Aim Controls | Sensitivity and FOV',
    description:
      'Compare Dead by Daylight in-game sensitivity with listed aim and FOV options. Check current product details before changing settings.',
  },
  roles: {
    title: 'Dead by Daylight ESP Filters | Killer and Survivor',
    description:
      'Review player and role-marker options for Dead by Daylight. Check the published visibility settings and keep the overlay readable.',
  },
  'buy-dbd-combat-assist-ranked': {
    title: 'Buy Dead by Daylight Aim Assist | Pro Checkout',
    description:
      'Review Pro aim features, compatibility, support and checkout steps before buying Dead by Daylight software.',
  },
  dupe: {
    title: 'Dead by Daylight Dupe Scams vs Real Cheats',
    description:
      'Dupe exploit rumors vs server-side checks—why Dead by Daylight account scams fail & buyers stick to maintained private loaders on cheatsdbd.org.',
  },
  free: {
    title: 'Free Dead by Daylight Tools | Limits and Alternatives',
    description: 'Learn what free Dead by Daylight tools can and cannot do. Compare practice options with paid PC products and review account risks.',
  },
  Windows: {
    title: 'Dead by Daylight Cheats on PC',
    description:
      'Check Dead by Daylight PC requirements, Windows compatibility and anti-cheat considerations before installing third-party software.',
  },
  settings: {
    title: 'Best Dead by Daylight Settings | FPS & Controls 2026',
    description:
      'Graphics, sensitivity & keybind baselines for Dead by Daylight—stable FPS and readable HUD before you tune ESP or aim assist modules.',
  },
  'dbd-combat-assist-silent-magic-bullet': {
    title: 'Dead by Daylight Aim Assist Claims | Risks and Limits',
    description:
      'Review claims about hidden aim behaviors in Dead by Daylight and understand why no product description can promise account safety.',
  },
  'dbd-resources-aim': {
    title: 'Dead by Daylight ESP and Aim Options | Guide',
    description:
      'Compare Dead by Daylight ESP and aim-assist settings for match awareness, target selection and clearer overlays.',
  },
  'dbd-esp-ESP': {
    title: 'Buy Dead by Daylight ESP | Lite Checkout Path',
    description:
      'Compare Dead by Daylight Lite ESP features, current status and checkout steps. Confirm supported modules before buying.',
  },
  'dbd-movement-macros': {
    title: 'Dead by Daylight Movement Macros | Controls and Limits',
    description:
      'Learn how movement macros differ from listed Dead by Daylight aim options. Review product details and account risks before changing settings.',
  },
  'dbd-patch-day-checklist': {
    title: 'Dead by Daylight Patch Day Checklist | Status and Setup',
    description: 'Check game updates, product status, and support notes after a Dead by Daylight patch. Confirm compatibility before opening a loader.',
  },
  'dbd-anti-cheat-undetected': {
    title: 'anti-cheat & Undetected Labels on Dead by Daylight',
    description:
      'How anti-cheat and server checks interact with external cheats—what loaders can still do, what gets blocked & how status updates after patches.',
  },
  'dbd-accounts': {
    title: 'Dead by Daylight Accounts After Bans | HWID Tips',
    description:
      'Fresh accounts after HWID bans—hardware flags, spoofer timing, UGC appeals & habits before you buy Dead by Daylight cheats on a rebuilt PC.',
  },
};

/** Accurate SERP copy for the fourteen established guides whose topics and URLs stay fixed. */
const dbd_GUIDE_META: Record<string, BlogPostMeta> = {
  'stream-proof': {
    title: 'Dead by Daylight Stream Overlay Guide | OBS and Capture',
    description: 'Learn what an Dead by Daylight overlay may show in OBS, Discord and capture cards. Test your setup and confirm current product support before streaming.',
  },
  external: {
    title: 'Dead by Daylight DMA Setup | Hardware Requirements',
    description: 'A Dead by Daylight DMA setup uses a second PC and compatible DMA hardware. Compare it with a single-PC loader and confirm your system before checkout.',
  },
  'eac-error': {
    title: 'Dead by Daylight Launch Errors | EAC and PC Setup',
    description: 'Troubleshoot Dead by Daylight launch and Easy Anti-Cheat errors. Check game files, updates and support steps before assuming an account restriction.',
  },
  hwid: {
    title: 'Dead by Daylight HWID Spoofer | Ban and Device Guide',
    description: 'Understand Dead by Daylight account and device restrictions. Learn what an HWID spoofer claims to do and what to verify before buying.',
  },
  'patch-day': {
    title: 'Dead by Daylight Patch Day | Status and Compatibility',
    description: 'Use Dead by Daylight patch notes and the current product status to check compatibility after each update. Know when to pause an older loader.',
  },
  'console-cmds': {
    title: 'Dead by Daylight Admin Commands vs PC Tools',
    description: 'See how Dead by Daylight practice options, commands and third party PC tools differ. Check supported modes and current feature details.',
  },
  'use-codes': {
    title: 'How to Activate Dead by Daylight Tools After Checkout',
    description: 'Follow Dead by Daylight checkout and activation steps. Confirm delivery, system compatibility and current status before your first session.',
  },
  'dbd-cheats-missions-squad': {
    title: 'Dead by Daylight ESP Presets | Squad and Solo Play',
    description: 'Compare documented ESP and radar options for Dead by Daylight and keep the on-screen display clear.',
  },
  'cheat-codes': {
    title: 'Dead by Daylight Cheat Codes and Locker Codes Explained',
    description: 'Learn the difference between Dead by Daylight locker codes, practice settings and PC tools. Check official code sources and current platform support.',
  },
  'console-tips': {
    title: 'Dead by Daylight PC Setup vs Live Match Cheats',
    description: 'Legit graphics, FPS and controls vs Dead by Daylight PC loaders—when maintained ESP beats offline tricks and practice-only tools.',
  },
  'buy-dbd-combat-assist-ranked': {
    title: 'Buy Dead by Daylight Pro | Aim Assist Checklist',
    description: 'Review Pro aim assist, FOV, smoothing and loader setup before buying. Confirm current modules and status on cheatsdbd.org.',
  },
  'are-dbd-cheats-safe': {
    title: 'Are Dead by Daylight Cheats Safe? Risks and Limits',
    description: 'Understand account risks, product limits, and what status labels mean before deciding whether to use third-party tools.',
  },
  loot: {
    title: 'Dead by Daylight Loot Guide | Markers and Routes',
    description: 'Keep Dead by Daylight loot markers readable, check useful containers, and plan a route without losing track of your team.',
  },
  'buy-guide': {
    title: 'Dead by Daylight Cheat Subscription | Plans and Value',
    description: 'Compare Dead by Daylight plan lengths, feature access and current status. Check checkout prices and renewal terms before choosing a subscription.',
  },
};

const CURRENT_BLOG_META: Record<string, BlogPostMeta> = {
  features: {
    title: 'Dead by Daylight Feature Guide | Awareness and Aim',
    description: 'Learn how player awareness, aim practice, and setup choices affect a Dead by Daylight match. Check current feature details before use.',
  },
  'runner-roles': {
    title: 'Dead by Daylight Survivor Teamwork Guide',
    description: 'Learn how Runner abilities, team roles, and clear callouts can help your crew work together in Dead by Daylight.',
  },
  elite: {
    title: 'Dead by Daylight Fight Timing | Push, Hold, or Reset',
    description: 'Read the fight, use cover, and make a clear call with your team. Learn when to push, hold an angle, or reset in Dead by Daylight.',
  },
  'buy-guide': {
    title: 'Dead by Daylight Purchase Checklist | Status and Setup',
    description: 'Review product details, delivery steps, compatibility, and current Dead by Daylight status before placing an order.',
  },
  loot: {
    title: 'Dead by Daylight Loot Guide | Markers and Routes',
    description: 'Keep loot markers readable, check useful containers, and plan a route without losing track of your team.',
  },
};

export function getBlogPostMeta(slug: string): BlogPostMeta | undefined {
  return CURRENT_BLOG_META[slug] ?? BLOG_POST_META[slug] ?? dbd_GUIDE_META[slug];
}
