import { PRODUCT_BASE } from '../config/site';
import { oncehuman_IMAGE_URLS, oncehuman_RAID_IMAGE_URLS } from './oncehumanImageUrls';

export interface FeatureScreenshot {
  src: string;
  alt: string;
}

export interface FeaturePageData {
  slug: string;
  label: string;
  section: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  explanation: string;
  availability: string;
  settings: string[];
  screenshots: FeatureScreenshot[];
  productHref: string;
  productLabel: string;
}

const shot = (src: string, alt: string): FeatureScreenshot => ({ src, alt });

export const featurePages: FeaturePageData[] = [
  {
    slug: 'aimbot',
    label: 'Aimbot',
    section: 'Aim options',
    title: 'Aimbot and soft aim',
    metaTitle: 'Once Human Aimbot | Pro Soft Aim Options',
    metaDescription: 'See the Pro soft aim, target selection, FOV, and smoothing options listed for Once Human. No hard-lock mode is listed.',
    summary: 'The current Pro listing describes soft aim and related aim controls.',
    explanation: 'The product data lists soft aim, an aim-assist curve helper, target selection, an FOV circle, and smoothing controls. It does not list a hard-lock aimbot mode, so this page only describes the options that are actually named.',
    availability: 'Listed with Pro. Confirm current availability on the product page before checkout.',
    settings: ['Soft aim', 'Aim assist and curve helper', 'Target selector and target selection', 'FOV circle drawing', 'Smoothing and delay tuning'],
    screenshots: [shot(oncehuman_IMAGE_URLS[4], 'Once Human Pro aim options screenshot'), shot(oncehuman_IMAGE_URLS[5], 'Once Human soft aim settings screenshot')],
    productHref: `${PRODUCT_BASE}pro/`,
    productLabel: 'See Pro details',
  },
  {
    slug: 'esp',
    label: 'ESP',
    section: 'Player awareness',
    title: 'Player ESP',
    metaTitle: 'Once Human ESP | Player Markers and Radar',
    metaDescription: 'Review the listed Once Human ESP options, including player boxes, names, distance, team markers, and visibility controls.',
    summary: 'Lite lists player markers, distance labels, and visibility controls.',
    explanation: 'ESP is the on-screen player information listed on the Lite plan. The published feature list names boxes, player names and distance, team and opponent markers, and visibility controls.',
    availability: 'Listed with Lite. Pro includes the Lite awareness features according to the product listing.',
    settings: ['Player ESP boxes', 'Player name and distance tags', 'Team and opponent markers', 'Adjustable marker visibility', 'Team color filter'],
    screenshots: [shot(oncehuman_RAID_IMAGE_URLS[1], 'Once Human screenshot used for player ESP'), shot(oncehuman_IMAGE_URLS[1], 'Once Human player ESP product options screenshot')],
    productHref: `${PRODUCT_BASE}lite/`,
    productLabel: 'See Lite details',
  },
  {
    slug: 'wallhack',
    label: 'Wallhack',
    section: 'Player awareness',
    title: 'Wallhack-style player ESP',
    metaTitle: 'Once Human Wallhack | ESP Feature Details',
    metaDescription: 'See what the Once Human product listing actually names under ESP and which visibility settings are published.',
    summary: 'Wallhack is not listed as a separate module; the product page lists player ESP.',
    explanation: 'The current product data names player ESP boxes and markers. It does not publish a separate feature named Wallhack, so this page points to the ESP options instead of claiming an extra module.',
    availability: 'See the current Lite ESP listing. No separate Wallhack settings are published.',
    settings: ['Player ESP boxes', 'Player name and distance tags', 'Team and opponent markers', 'Adjustable marker visibility'],
    screenshots: [shot(oncehuman_RAID_IMAGE_URLS[1], 'Once Human screenshot used for wallhack-style player ESP'), shot(oncehuman_IMAGE_URLS[0], 'Once Human player visibility product screenshot')],
    productHref: `${PRODUCT_BASE}lite/`,
    productLabel: 'See ESP details',
  },
  {
    slug: 'loot-esp',
    label: 'Loot ESP',
    section: 'Player awareness',
    title: 'Loot alerts and markers',
    metaTitle: 'Once Human Loot ESP | Listed Feature Details',
    metaDescription: 'Check the loot-alert wording in the Once Human feature overview and see what settings the current product list publishes.',
    summary: 'The feature overview mentions loot alerts; detailed filters are not listed.',
    explanation: 'The existing feature overview mentions loot alerts, but the current Lite and Pro feature lists do not spell out separate loot categories, ranges, or filters. This page keeps to the information that is published.',
    availability: 'Loot alerts are mentioned in the feature overview. Ask support to confirm whether they are available in the current build.',
    settings: ['Loot alerts are mentioned in the overview', 'No loot filter or range options are published'],
    screenshots: [shot(oncehuman_RAID_IMAGE_URLS[0], 'Once Human screenshot used for loot alert details'), shot(oncehuman_IMAGE_URLS[2], 'Once Human loot alert feature screenshot')],
    productHref: `${PRODUCT_BASE}lite/`,
    productLabel: 'Check current Lite listing',
  },
  {
    slug: 'radar',
    label: 'Radar',
    section: 'HUD and display',
    title: 'Radar overlay',
    metaTitle: 'Once Human Radar Overlay | Lite Features',
    metaDescription: 'See the radar, distance, and marker visibility options named in the Once Human Lite product listing.',
    summary: 'Lite lists a radar overlay and distance readouts.',
    explanation: 'The product list names a radar overlay, distance readouts, marker visibility, team color filtering, and map-awareness settings. Check the live product page for the current build details.',
    availability: 'Listed with Lite. Confirm current availability after game updates.',
    settings: ['Radar overlay', 'Distance readouts', 'Adjustable marker visibility', 'Team color filter', 'Map awareness settings'],
    screenshots: [shot(oncehuman_IMAGE_URLS[0], 'Once Human radar and HUD product screenshot'), shot(oncehuman_RAID_IMAGE_URLS[2], 'Once Human screenshot used for radar display details')],
    productHref: `${PRODUCT_BASE}lite/`,
    productLabel: 'See Lite details',
  },
  {
    slug: 'fov-smoothing',
    label: 'FOV and smoothing',
    section: 'Aim options',
    title: 'FOV and smoothing settings',
    metaTitle: 'Once Human FOV and Smoothing | Pro Options',
    metaDescription: 'Review the FOV circle, smoothing, and delay controls named in the Once Human Pro listing.',
    summary: 'Pro lists an FOV circle and smoothing and delay controls.',
    explanation: 'These are the aim settings named in the Pro feature list. The listing does not specify numeric ranges here, so check the current product build or ask support for exact values.',
    availability: 'Listed with Pro. Exact ranges may depend on the current build.',
    settings: ['FOV circle drawing', 'Smoothing tuning', 'Delay tuning', 'Target selection options'],
    screenshots: [shot(oncehuman_IMAGE_URLS[4], 'Once Human Pro FOV settings screenshot'), shot(oncehuman_RAID_IMAGE_URLS[2], 'Once Human screenshot used for smoothing settings')],
    productHref: `${PRODUCT_BASE}pro/`,
    productLabel: 'See Pro details',
  },
  {
    slug: 'stream-proof',
    label: 'Stream-proof mode',
    section: 'HUD and display',
    title: 'Stream-proof overlay mode',
    metaTitle: 'Once Human Stream-Proof Overlay | Feature Details',
    metaDescription: 'Read about the stream-proof overlay mode listed for Once Human and check capture behavior with a local recording.',
    summary: 'The product list includes a stream-proof overlay mode.',
    explanation: 'The listing describes hiding overlays from OBS game capture. Capture behavior can differ by recording method, so make a local test with your own setup before streaming.',
    availability: 'Stream-proof overlay mode appears in the Lite feature list. Confirm current support before use.',
    settings: ['Stream-proof overlay mode', 'Test OBS game capture locally', 'Other capture methods are not guaranteed by the listing'],
    screenshots: [shot(oncehuman_IMAGE_URLS[1], 'Once Human stream-proof overlay screenshot'), shot(oncehuman_IMAGE_URLS[2], 'Once Human capture settings product screenshot')],
    productHref: `${PRODUCT_BASE}lite/`,
    productLabel: 'See current product details',
  },
  {
    slug: 'skin-preview',
    label: 'Skin preview',
    section: 'Other tools',
    title: 'Skin preview',
    metaTitle: 'Once Human Skin Preview | Local Tool Details',
    metaDescription: 'Learn what the Once Human skin preview is listed to do and check supported items before choosing the separate utility.',
    summary: 'The listed skin tool previews cosmetics locally on your PC.',
    explanation: 'The product page describes a local preview. It does not add cosmetics to your account or change what is stored in your inventory. The supported item list should be confirmed on the product page.',
    availability: 'Listed as a separate skin-changer utility. Check the current supported-item list.',
    settings: ['Local cosmetic preview', 'Supported items depend on the current product list', 'No account inventory change is listed'],
    screenshots: [shot(oncehuman_IMAGE_URLS[2], 'Once Human local skin preview screenshot'), shot(oncehuman_IMAGE_URLS[3], 'Once Human cosmetic preview details screenshot')],
    productHref: `${PRODUCT_BASE}unlock-all/`,
    productLabel: 'See skin preview details',
  },
  {
    slug: 'hwid-spoofer',
    label: 'HWID spoofer',
    section: 'Other tools',
    title: 'HWID spoofer utility',
    metaTitle: 'Once Human HWID Spoofer | Utility Options',
    metaDescription: 'Review the HWID utility options named on the Once Human product page, including restore-point and verification steps.',
    summary: 'A separate utility with a restore-point checklist and verification steps.',
    explanation: 'The product page lists disk serial tools, MAC address rotation, a compatibility scan, driver-conflict checks, and post-change verification. It does not reverse account-only bans or guarantee an account outcome.',
    availability: 'Separate utility. Follow the current setup guide and confirm compatibility before use.',
    settings: ['Disk serial profile tools', 'MAC address rotation', 'Restore-point checklist', 'Compatibility scan and driver-conflict detection', 'Post-change verification'],
    screenshots: [shot(oncehuman_IMAGE_URLS[3], 'Once Human HWID utility options screenshot'), shot(oncehuman_IMAGE_URLS[5], 'Once Human HWID setup details screenshot')],
    productHref: `${PRODUCT_BASE}hwid-spoofer/`,
    productLabel: 'See HWID utility details',
  },
  {
    slug: 'ugc',
    label: 'UGC appeal workspace',
    section: 'Other tools',
    title: 'UGC appeal workspace',
    metaTitle: 'Once Human UGC | Appeal Workspace Details',
    metaDescription: 'See what the Once Human UGC workspace is listed for and review its limits before using the separate utility.',
    summary: 'UGC organizes appeal notes and case materials; it does not remove bans.',
    explanation: 'The product page describes an appeal workspace for organizing notes, screenshots, and timelines. It does not bypass platform review or guarantee a successful appeal.',
    availability: 'Separate utility. Outcomes depend on the platform and the details of each case.',
    settings: ['Organize case notes', 'Keep screenshots and timelines together', 'No automatic unban or appeal outcome is listed'],
    screenshots: [shot(oncehuman_IMAGE_URLS[2], 'Once Human UGC appeal workspace screenshot'), shot(oncehuman_IMAGE_URLS[4], 'Once Human UGC case materials screenshot')],
    productHref: `${PRODUCT_BASE}ugc/`,
    productLabel: 'See UGC details',
  },
  {
    slug: 'cloud-dma',
    label: 'Cloud DMA',
    section: 'Other tools',
    title: 'Cloud DMA utility',
    metaTitle: 'Once Human DMA Feature Menu | Hardware Needs',
    metaDescription: 'Review the separate Once Human Cloud DMA listing and confirm its hardware and second-PC requirements before checkout.',
    summary: 'A separate utility for compatible two-PC setups.',
    explanation: 'The existing product listing describes Cloud DMA as a separate add-on for a two-PC setup. It does not publish extra menu settings here; check the product page for current requirements.',
    availability: 'Separate add-on. Confirm compatible hardware and setup requirements before checkout.',
    settings: ['Two-PC setup', 'Compatible DMA hardware', 'Current setup requirements are listed on the product page'],
    screenshots: [shot(oncehuman_IMAGE_URLS[0], 'Once Human Cloud DMA setup screenshot'), shot(oncehuman_IMAGE_URLS[5], 'Once Human Cloud DMA product details screenshot')],
    productHref: `${PRODUCT_BASE}cloud-dma/`,
    productLabel: 'See Cloud DMA details',
  },
];

export const getFeaturePage = (slug: string): FeaturePageData | undefined =>
  featurePages.find((feature) => feature.slug === slug);

export const featureSections = [...new Set(featurePages.map((feature) => feature.section))].map((section) => ({
  title: section,
  items: featurePages.filter((feature) => feature.section === section && feature.slug !== 'radar'),
}));

/** Plain explanations for each published menu item, in the same order as its settings list. */
export const featureSettingHelp: Record<string, string[]> = {
  aimbot: [
    'Makes small aim changes toward a chosen target. It is described as soft aim, not a hard lock.',
    'Changes how aim input responds. The listing does not give exact values, so check the current menu.',
    'Chooses which target the aim option follows when more than one is nearby.',
    'Draws a circle to show the area where the aim option can act.',
    'Controls how quickly aim changes happen and adds a delay before a change.',
  ],
  esp: [
    'Draws a box around a player so the marker is easier to notice.',
    'Shows the player name and how far away they are, when those labels are enabled.',
    'Uses markers to help tell teammates from opponents.',
    'Lets you show or hide marker details to keep the screen easier to read.',
    'Uses team colors to make the groups easier to tell apart.',
  ],
  wallhack: [
    'Shows a player box as part of the listed ESP display.',
    'Adds a name and distance label when the option is available.',
    'Helps separate team and opponent markers.',
    'Lets you choose which marker details appear. No separate wallhack menu is listed.',
  ],
  'loot-esp': [
    'The overview mentions loot alerts, but does not list their exact behavior or item types.',
    'The current public listing does not name loot filters or a distance setting. Ask support to confirm.',
  ],
  'fov-smoothing': [
    'Shows the aim area as a circle so you can see its size on screen.',
    'Sets how gently aim input changes over time.',
    'Sets a wait before an aim change takes effect.',
    'Chooses the target used by the aim options. Exact choices can vary by build.',
  ],
  'stream-proof': [
    'The listing says this can hide the overlay from OBS game capture. It does not promise the same result for every capture method.',
    'Record a short local clip with your own OBS scene and watch the saved video before streaming.',
    'Other recording tools may capture the screen in a different way, so test each one you use.',
  ],
  'skin-preview': [
    'Shows supported cosmetic looks on your own screen as a preview.',
    'The supported items depend on the current product list. Check that list before choosing.',
    'A local preview does not add items to your account inventory.',
  ],
  'hwid-spoofer': [
    'Lists tools for changing or checking disk serial information on the computer.',
    'Lists an option to rotate the network adapter address. Follow the current guide.',
    'The checklist asks you to make a restore point before changing device settings.',
    'Checks for listed compatibility needs and possible driver conflicts.',
    'Helps you check the computer after the listed changes are made.',
  ],
  ugc: [
    'Keeps notes about an appeal case together in one place.',
    'Groups screenshots and dates so they are easier to find when writing an appeal.',
    'This is an organizer. It does not remove a ban or promise an appeal result.',
  ],
  'cloud-dma': [
    'The listing describes a setup that uses a second computer.',
    'The setup needs supported DMA hardware. Check the product page for the current list.',
    'Review the latest requirements before buying, because hardware needs can change.',
  ],
};
