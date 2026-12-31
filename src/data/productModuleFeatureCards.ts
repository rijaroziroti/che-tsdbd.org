import type { IconName } from '../components/icons/types';
import { PRODUCT_BASE } from '../config/site';

export interface ProductModuleFeature {
  title: string;
  desc: string;
}

export interface ProductModuleFeatureCard {
  id: string;
  title: string;
  icon: IconName;
  features: ProductModuleFeature[];
  highlight?: boolean;
  href?: string;
}

export const PRODUCT_MODULE_FEATURE_CARDS: ProductModuleFeatureCard[] = [
  {
    id: 'combat',
    title: 'Combat & Aim',
    icon: 'stepCrosshair',
    highlight: true,
    href: `${PRODUCT_BASE}pro/`,
    features: [
      {
        title: 'Target Selection',
        desc: 'The Pro listing includes target selection for its aim controls. Check the product page for current options.',
      },
      {
        title: 'Aim Assistance',
        desc: 'The Pro listing names soft aim and an aim-assist curve helper.',
      },
      {
        title: 'FOV and smoothing',
        desc: 'Review the listed FOV circle, smoothing, and delay controls.',
      },
      {
        title: 'Saved settings',
        desc: 'The Pro listing includes saved settings. Confirm current behavior on the product page.',
      },
    ],
  },
  {
    id: 'vision',
    title: 'Vision & ESP',
    icon: 'eye',
    href: `${PRODUCT_BASE}lite/`,
    features: [
      {
        title: 'Player Awareness',
        desc: 'Lite lists player indicators with names and distance labels.',
      },
      {
        title: 'Team Identification',
        desc: 'Use the listed team and opponent markers to tell player groups apart.',
      },
      {
        title: 'Distance Indicators',
        desc: 'Read the distance labels named in the current Lite feature list.',
      },
      {
        title: 'Visual Clarity',
        desc: 'Adjust marker visibility and team colors using the listed display controls.',
      },
    ],
  },
  {
    id: 'tactical',
    title: 'Tactical & Map Intel',
    icon: 'mapOverlay',
    href: `${PRODUCT_BASE}lite/`,
    features: [
      {
        title: 'Radar and map awareness',
        desc: 'Lite lists a radar-style overlay and map-awareness settings. Check current details.',
      },
      {
        title: 'Player markers',
        desc: 'Review the player and role markers named in the current product listing.',
      },
      {
        title: 'Distance labels',
        desc: 'Use listed distance labels to read player spacing during a trial.',
      },
      {
        title: 'Display controls',
        desc: 'Confirm available visibility and color controls on the Lite product page.',
      },
    ],
  },
  {
    id: 'performance',
    title: 'Performance & Recovery',
    icon: 'refresh',
    href: '/blog/patch-day/',
    features: [
      {
        title: 'Game Stability',
        desc: 'Keep gameplay smooth and reduce unnecessary interruptions.',
      },
      {
        title: 'Settings Optimization',
        desc: 'Find suitable graphics and performance settings for your PC.',
      },
      {
        title: 'Crash Recovery',
        desc: 'Troubleshooting guidance for common launch errors and crashes.',
      },
      {
        title: 'Update Compatibility',
        desc: 'Track game updates and loader compatibility from the status page.',
      },
    ],
  },
  {
    id: 'configs',
    title: 'Configs & Launcher',
    icon: 'settings',
    href: '/blog/settings/',
    features: [
      {
        title: 'Saved settings',
        desc: 'The Pro listing names saved settings; cloud syncing is not listed.',
      },
      {
        title: 'Product setup',
        desc: 'Follow the current Windows setup requirements and loader instructions.',
      },
      {
        title: 'Control Profiles',
        desc: 'Review published aim and display settings before changing your setup.',
      },
      {
        title: 'Update status',
        desc: 'Check the status page after Dead by Daylight updates before using the loader.',
      },
    ],
  },
  {
    id: 'qol',
    title: 'Quality of Life',
    icon: 'toolkitQol',
    href: '/blog/settings/',
    features: [
      {
        title: 'Visual Settings',
        desc: 'Review the listed ESP visibility and color controls for a clear display.',
      },
      {
        title: 'Feature availability',
        desc: 'Confirm which options are currently available before choosing a product.',
      },
      {
        title: 'Alt-Tab Stability',
        desc: 'Switch between Dead by Daylight, Discord, Steam, and the loader cleanly.',
      },
      {
        title: 'Clean HUD Setup',
        desc: 'Keep the listed player markers readable and remove display items you do not need.',
      },
    ],
  },
];
