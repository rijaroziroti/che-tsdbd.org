import type { IconName } from '../components/icons/types';
import { PRODUCT_BASE } from '../config/site';

export interface ProductFeatureBullet {
  title: string;
  desc: string;
}

export interface ProductFeatureFlipCard {
  index: number;
  num: string;
  title: string;
  icon: IconName;
  bullets: ProductFeatureBullet[];
  viz: 'combat' | 'vision' | 'stealth' | 'account' | 'hwid' | 'qol';
  href: string;
}

export const PRODUCT_FEATURE_FLIP_CARDS: ProductFeatureFlipCard[] = [
  {
    index: 0,
    num: '01',
    title: 'Combat & aim',
    icon: 'stepCrosshair',
    viz: 'combat',
    href: `${PRODUCT_BASE}pro/`,
    bullets: [
      { title: 'Soft aim', desc: 'The Pro listing includes soft aim with listed smoothing options.' },
      { title: 'Aim assist', desc: 'The Pro feature list names an aim-assist curve helper.' },
      { title: 'Target and FOV controls', desc: 'Review target selection, FOV circle, and delay settings on the product page.' },
    ],
  },
  {
    index: 1,
    num: '02',
    title: 'Vision & clarity',
    icon: 'eye',
    viz: 'vision',
    href: `${PRODUCT_BASE}lite/`,
    bullets: [
      { title: 'Player markers', desc: 'Lite lists player boxes, names, and distance labels.' },
      { title: 'Team indicators', desc: 'The current list includes team and opponent markers.' },
      { title: 'Radar and visibility', desc: 'Review the listed radar-style overlay and marker visibility controls.' },
    ],
  },
  {
    index: 2,
    num: '03',
    title: 'Stream-proof & status',
    icon: 'streamProof',
    viz: 'stealth',
    href: '/blog/stream-proof/',
    bullets: [
      { title: 'Stream-proof mode', desc: 'Hide overlays from OBS game capture when you record.' },
      { title: 'Product portal', desc: 'Use the official product portal for current access instructions.' },
      { title: 'Patch status', desc: 'Check current availability after a Dead by Daylight update.' },
    ],
  },
  {
    index: 3,
    num: '04',
    title: 'Account & appeals',
    icon: 'shieldCheck',
    viz: 'account',
    href: `${PRODUCT_BASE}ugc/`,
    bullets: [
      { title: 'UGC workspace', desc: 'Organize appeal notes, screenshots, and timelines in one place.' },
      { title: 'HWID utility', desc: 'Review the separate utility and its published device options.' },
      { title: 'No safety promise', desc: 'Neither utility guarantees account safety or a successful appeal.' },
    ],
  },
  {
    index: 4,
    num: '05',
    title: 'Hardware protection',
    icon: 'toolkitSpoofers',
    viz: 'hwid',
    href: `${PRODUCT_BASE}hwid-spoofer/`,
    bullets: [
      { title: 'Disk serial tools', desc: 'Review the disk serial options listed for the HWID utility.' },
      { title: 'MAC address rotation', desc: 'Check compatibility and setup notes before using this listed option.' },
      { title: 'Restore and verify', desc: 'Read the restore-point checklist and post-change verification steps.' },
    ],
  },
  {
    index: 5,
    num: '06',
    title: 'Quality of life',
    icon: 'toolkitQol',
    viz: 'qol',
    href: '/blog/settings/',
    bullets: [
      { title: 'Saved settings', desc: 'The Pro listing includes saved settings; cloud syncing is not listed.' },
      { title: 'Readable display', desc: 'Use the listed marker visibility and color controls to reduce clutter.' },
      { title: 'Current availability', desc: 'Check product status after game updates before relying on a feature.' },
    ],
  },
];
