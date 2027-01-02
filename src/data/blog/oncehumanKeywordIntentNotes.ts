import type { BlogBlock } from './types';

/** Supporting search intent copy using only current Once Human product terminology. */
export const oncehuman_KEYWORD_INTENT_NOTES: Record<string, BlogBlock[]> = {
  aimbot: [
    { type: 'h2', text: 'Aim assist and listed options' },
    { type: 'p', text: 'Aim assist is a product label, not a promise about a particular control or setting. Check the current product page for the options included in each tier and treat undocumented controls as unavailable.' },
  ],
  bones: [
    { type: 'h2', text: 'Check for documented target options' },
    { type: 'p', text: 'Do not assume a target selection setting is available unless it appears in the current product documentation. Product names and community descriptions do not confirm support.' },
  ],
  skins: [
    { type: 'h2', text: 'Cosmetic preview and account items' },
    { type: 'p', text: 'A local preview is different from an item permanently added to an account or visible to other players. Check the current product description for the exact behavior.' },
  ],
  features: [
    { type: 'h2', text: 'Use the current feature list' },
    { type: 'p', text: 'Feature names can change. Compare the product page with the feature you need, and do not infer support from general terms such as menu, overlay, or loader.' },
  ],
  steam: [
    { type: 'h2', text: 'Check PC compatibility' },
    { type: 'p', text: 'Confirm the current game and Windows compatibility details on the product page. Controller support and native console support are separate questions; ask support when a detail is not published.' },
  ],
  'buy-guide': [
    { type: 'h2', text: 'Check current checkout details' },
    { type: 'p', text: 'Use the current checkout page for price, term, and renewal information. Check product status and the published feature list before ordering.' },
  ],
  'console-tips': [
    { type: 'h2', text: 'Confirm platform support' },
    { type: 'p', text: 'Check the current product page for supported platforms. A PC product listing does not imply native console compatibility.' },
  ],
  'cheat-codes': [
    { type: 'h2', text: 'Promotional codes and software are different' },
    { type: 'p', text: 'Promotional codes are issued through the game’s official channels when available. They are separate from third-party PC software. Check the publisher’s current information for valid codes.' },
  ],
  'patch-day': [
    { type: 'h2', text: 'Check status after updates' },
    { type: 'p', text: 'Official patch notes do not confirm third-party compatibility. Review the product status after an update and wait while the product is marked Updating or Offline.' },
  ],
  'what-are-oncehuman-cheats': [
    { type: 'h2', text: 'Read product descriptions carefully' },
    { type: 'p', text: 'Search terms can refer to different products or claims. Check the actual feature list, supported game version, and current status instead of relying on a label alone.' },
  ],
  esp: [
    { type: 'h2', text: 'ESP options and visibility' },
    { type: 'p', text: 'ESP describes on-screen information, but the exact categories and settings depend on the current product. Confirm player or world options on the listing before assuming they are included.' },
  ],
  loot: [
    { type: 'h2', text: 'Check which loot options are listed' },
    { type: 'p', text: 'The term loot ESP does not confirm which items or markers a product supports. Review the current listing and avoid relying on screenshots from another product or an older version.' },
  ],
  recoil: [
    { type: 'h2', text: 'Do not assume undocumented controls' },
    { type: 'p', text: 'Product labels and search phrases do not establish that recoil or other control options are included. Check the current feature list for exact wording.' },
  ],
  'map-overlay': [
    { type: 'h2', text: 'Map and radar display' },
    { type: 'p', text: 'Confirm which map or radar display options are documented for the current product. Keep the screen readable and check compatibility after game updates.' },
  ],
  external: [
    { type: 'h2', text: 'Check product architecture claims' },
    { type: 'p', text: 'External and DMA describe different setups. Read the specific product page to understand its stated requirements; do not assume that one listing includes another product.' },
  ],
  hwid: [
    { type: 'h2', text: 'Hardware tools do not guarantee account recovery' },
    { type: 'p', text: 'A hardware identifier utility cannot promise protection from account action or reverse a sanction. Use official account support for appeals and check product documentation for stated requirements.' },
  ],
  'are-oncehuman-cheats-safe': [
    { type: 'h2', text: 'Understand the account risk' },
    { type: 'p', text: 'No third-party tool can guarantee account safety. A current compatibility status is time-sensitive and does not promise that future account action will not occur.' },
  ],
  'undetected-oncehuman-cheats': [
    { type: 'h2', text: 'Status is not a safety guarantee' },
    { type: 'p', text: 'Check the live status page for current compatibility. An Online label cannot guarantee future compatibility or prevent account action.' },
  ],
};
