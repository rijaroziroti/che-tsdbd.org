import type { BlogBlock, BlogPostFull } from './types';
import { getEffectiveReadTime } from './meta';
import { resolveBlogGuideCover } from './covers';

type Guide = { title: string; desc: string };

/** Dedicated copy for existing Dead by Daylight guide URLs. */
const guides: Record<string, Guide> = {
  'map-overlay': { title: 'Dead by Daylight Map Overlay Guide', desc: 'A practical guide to checking map and radar display options listed for Dead by Daylight products.' },
  vehicles: { title: 'Dead by Daylight Product Options Guide', desc: 'Review the current product details and status before choosing a Dead by Daylight tool.' },
  cameras: { title: 'Dead by Daylight Display Settings Guide', desc: 'Keep the game view clear and comfortable while reviewing the settings documented for each product.' },
  recoil: { title: 'Dead by Daylight Aim Assist Information', desc: 'Understand the aim assist details that are actually published for the current product.' },
  roles: { title: 'Dead by Daylight Player Awareness Guide', desc: 'Review player awareness options and keep any on-screen information clear and easy to read.' },
  dupe: { title: 'Dead by Daylight Cheat and Scam Claims', desc: 'Check product claims carefully and protect your game and account credentials.' },
  free: { title: 'Free Dead by Daylight Cheat Download Safety', desc: 'Be careful with unknown downloads and verify product status and published details before installing.' },
  steam: { title: 'Dead by Daylight PC Setup Guide', desc: 'Check the game installation and current product compatibility information before launch.' },
  settings: { title: 'Dead by Daylight PC Settings for Clear Gameplay', desc: 'Make measured changes to the game’s own display settings and keep a record of what works.' },
  'dbd-combat-assist-silent-magic-bullet': { title: 'Dead by Daylight Aim Assist Claims Explained', desc: 'Learn how to assess aim assist claims against the options documented on the current product page.' },
  'dbd-resources-aim': { title: 'Dead by Daylight Loot ESP and Aim Assist', desc: 'Compare the loot and aim features actually listed for the current Dead by Daylight product.' },
  'dbd-esp-ESP': { title: 'Dead by Daylight ESP Options Guide', desc: 'Review the ESP options shown on the current product page and avoid assuming undocumented settings.' },
  'dbd-movement-macros': { title: 'Dead by Daylight Movement and Input Guide', desc: 'Review documented product options and use the game’s standard controls for movement.' },
  'dbd-patch-day-checklist': { title: 'Dead by Daylight Patch Day Checklist', desc: 'Check game updates, product status, and current compatibility before starting the loader.' },
  'dbd-anti-cheat-undetected': { title: 'Dead by Daylight Cheat Status and Ban Risk', desc: 'Understand that compatibility status is time-sensitive and cannot guarantee account safety.' },
  'dbd-combat-assist-esp-explained': { title: 'Dead by Daylight ESP and Aim Assist Explained', desc: 'A plain-language overview of the ESP and aim options documented for the current product.' },
  'dbd-accounts': { title: 'Dead by Daylight Account Safety and Appeals', desc: 'Keep account credentials private and use official channels for account recovery and appeals.' },
  'what-are-dbd-cheats': { title: 'What Are Dead by Daylight Cheats?', desc: 'Learn how to read product listings, understand stated features, and check current status.' },
  'undetected-dbd-cheats': { title: 'Dead by Daylight Cheat Status Guide', desc: 'Check current compatibility while remembering that no status label guarantees future safety.' },
  features: { title: 'Dead by Daylight Cheat Features Guide', desc: 'Review the product’s published feature list and current status before choosing an option.' },
  'lite-vs-pro': { title: 'Dead by Daylight Lite vs Pro', desc: 'Compare the current Lite and Pro listings to see which published options fit your needs.' },
  elite: { title: 'Dead by Daylight Legacy Tier Information', desc: 'Check current product pages for available tiers and disregard outdated legacy listings.' },
  aimbot: { title: 'Dead by Daylight Aim Assist Guide', desc: 'Review the aim assist details and settings that are explicitly documented for the product.' },
  esp: { title: 'Dead by Daylight ESP Guide', desc: 'Learn how to review documented player and world ESP options without assuming unlisted features.' },
  fov: { title: 'Dead by Daylight FOV and Display Guide', desc: 'Adjust the game’s view for comfort and check the product listing for any documented FOV options.' },
  skins: { title: 'Dead by Daylight Skin Changer Guide', desc: 'Check the product description to understand exactly what its skin preview feature changes.' },
  bones: { title: 'Dead by Daylight Aim Settings Information', desc: 'Only use settings that appear in the current product documentation; undocumented target options are not confirmed.' },
};

export const isdbdGuideSlug = (slug: string): boolean => Object.hasOwn(guides, slug);

export function dbdGuideFor(post: BlogPostFull): BlogPostFull | null {
  const guide = guides[post.slug];
  if (!guide) return null;

  const body: BlogBlock[] = [
    { type: 'p', text: guide.desc },
    { type: 'h2', text: 'Check the current product details' },
    { type: 'p', text: 'Feature availability can change. Use the current product page to confirm what is included, and treat options that are not listed there as unavailable.' },
    { type: 'h2', text: 'Check compatibility before launch' },
    { type: 'p', text: 'Review the status page after game updates and wait if the product is marked Updating or Offline. A compatibility status is not a guarantee of account safety.' },
    { type: 'h2', text: 'Protect your account information' },
    { type: 'p', text: 'Keep passwords and recovery codes private. Use official support and appeal channels for account issues; no third-party tool can promise an unban or zero risk.' },
    { type: 'cta', title: 'Compare Dead by Daylight products', text: 'Review current product details and status before choosing.', href: '/products/dbd-cheats/' },
  ];

  return {
    ...post,
    image: resolveBlogGuideCover(post.slug, post.image),
    title: guide.title,
    seoTitle: guide.title,
    desc: guide.desc,
    imageAlt: `Dead by Daylight gameplay image for ${guide.title}`,
    body,
    faqs: [{ q: 'What should I check before using this guide?', a: 'Check the current product listing and status page. Do not assume a feature is available unless it is explicitly listed.' }],
    readTime: getEffectiveReadTime({ ...post, title: guide.title, desc: guide.desc, body }),
  };
}
