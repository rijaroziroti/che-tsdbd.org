import type { BlogBlock, BlogPostFull } from './types';
import { getEffectiveReadTime } from './meta';
import { resolveBlogGuideCover } from './covers';

type Guide = { title: string; desc: string };

/** Dedicated copy for existing Once Human guide URLs. */
const guides: Record<string, Guide> = {
  'map-overlay': { title: 'Once Human Map Overlay Guide', desc: 'A practical guide to checking map and radar display options listed for Once Human products.' },
  vehicles: { title: 'Once Human Product Options Guide', desc: 'Review the current product details and status before choosing a Once Human tool.' },
  cameras: { title: 'Once Human Display Settings Guide', desc: 'Keep the game view clear and comfortable while reviewing the settings documented for each product.' },
  recoil: { title: 'Once Human Aim Assist Information', desc: 'Understand the aim assist details that are actually published for the current product.' },
  roles: { title: 'Once Human Player Awareness Guide', desc: 'Review player awareness options and keep any on-screen information clear and easy to read.' },
  dupe: { title: 'Once Human Cheat and Scam Claims', desc: 'Check product claims carefully and protect your game and account credentials.' },
  free: { title: 'Free Once Human Cheat Download Safety', desc: 'Be careful with unknown downloads and verify product status and published details before installing.' },
  steam: { title: 'Once Human PC Setup Guide', desc: 'Check the game installation and current product compatibility information before launch.' },
  settings: { title: 'Once Human PC Settings for Clear Gameplay', desc: 'Make measured changes to the game’s own display settings and keep a record of what works.' },
  'oncehuman-combat-assist-silent-magic-bullet': { title: 'Once Human Aim Assist Claims Explained', desc: 'Learn how to assess aim assist claims against the options documented on the current product page.' },
  'oncehuman-resources-aim': { title: 'Once Human Loot ESP and Aim Assist', desc: 'Compare the loot and aim features actually listed for the current Once Human product.' },
  'oncehuman-esp-ESP': { title: 'Once Human ESP Options Guide', desc: 'Review the ESP options shown on the current product page and avoid assuming undocumented settings.' },
  'oncehuman-movement-macros': { title: 'Once Human Movement and Input Guide', desc: 'Review documented product options and use the game’s standard controls for movement.' },
  'oncehuman-patch-day-checklist': { title: 'Once Human Patch Day Checklist', desc: 'Check game updates, product status, and current compatibility before starting the loader.' },
  'oncehuman-anti-cheat-undetected': { title: 'Once Human Cheat Status and Ban Risk', desc: 'Understand that compatibility status is time-sensitive and cannot guarantee account safety.' },
  'oncehuman-combat-assist-esp-explained': { title: 'Once Human ESP and Aim Assist Explained', desc: 'A plain-language overview of the ESP and aim options documented for the current product.' },
  'oncehuman-accounts': { title: 'Once Human Account Safety and Appeals', desc: 'Keep account credentials private and use official channels for account recovery and appeals.' },
  'what-are-oncehuman-cheats': { title: 'What Are Once Human Cheats?', desc: 'Learn how to read product listings, understand stated features, and check current status.' },
  'undetected-oncehuman-cheats': { title: 'Once Human Cheat Status Guide', desc: 'Check current compatibility while remembering that no status label guarantees future safety.' },
  features: { title: 'Once Human Cheat Features Guide', desc: 'Review the product’s published feature list and current status before choosing an option.' },
  'lite-vs-pro': { title: 'Once Human Lite vs Pro', desc: 'Compare the current Lite and Pro listings to see which published options fit your needs.' },
  elite: { title: 'Once Human Legacy Tier Information', desc: 'Check current product pages for available tiers and disregard outdated legacy listings.' },
  aimbot: { title: 'Once Human Aim Assist Guide', desc: 'Review the aim assist details and settings that are explicitly documented for the product.' },
  esp: { title: 'Once Human ESP Guide', desc: 'Learn how to review documented player and world ESP options without assuming unlisted features.' },
  fov: { title: 'Once Human FOV and Display Guide', desc: 'Adjust the game’s view for comfort and check the product listing for any documented FOV options.' },
  skins: { title: 'Once Human Skin Changer Guide', desc: 'Check the product description to understand exactly what its skin preview feature changes.' },
  bones: { title: 'Once Human Aim Settings Information', desc: 'Only use settings that appear in the current product documentation; undocumented target options are not confirmed.' },
};

export const isoncehumanGuideSlug = (slug: string): boolean => Object.hasOwn(guides, slug);

export function oncehumanGuideFor(post: BlogPostFull): BlogPostFull | null {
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
    { type: 'cta', title: 'Compare Once Human products', text: 'Review current product details and status before choosing.', href: '/products/oncehuman-cheats/' },
  ];

  return {
    ...post,
    image: resolveBlogGuideCover(post.slug, post.image),
    title: guide.title,
    seoTitle: guide.title,
    desc: guide.desc,
    imageAlt: `Once Human gameplay image for ${guide.title}`,
    body,
    faqs: [{ q: 'What should I check before using this guide?', a: 'Check the current product listing and status page. Do not assume a feature is available unless it is explicitly listed.' }],
    readTime: getEffectiveReadTime({ ...post, title: guide.title, desc: guide.desc, body }),
  };
}
