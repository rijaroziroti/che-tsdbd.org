/**
 * Meta titles & descriptions (≤150 chars) for forum threads (index uses PAGE_SEO).
 */
import { forumCopy } from '../data/forumCopy';

export interface ForumPostMeta {
  title: string;
  description: string;
}

export const FORUM_POST_META: Record<string, ForumPostMeta> = {
  'admin-official': {
    title: 'Forum: Live Raid Settings vs Practice Menus',
    description:
      'Which Dead by Daylight settings carry into a live trial? Buyers compare HUD, controls, and practice options before enabling listed overlays.',
  },
  'practice-console': {
    title: 'Forum: Controls Before Aim Modules',
    description:
      'Set camera controls, bindings, and a baseline before testing Dead by Daylight aim options. Compare profiles and read the current module list.',
  },
  'aim-drill-safe': {
    title: 'Forum: Practice Range Before Live Raids',
    description:
      'Practice timing and controls before a Dead by Daylight match. Share notes about low-risk drills and current product settings.',
  },
  'after-patch': {
    title: 'Forum: After an Dead by Daylight Update',
    description:
      'Post-patch checklist—game files, bindings, loader status & when to pause Dead by Daylight cheats until the status page shows Online again.',
  },
  'lite-or-pro': {
    title: 'Forum: Preparing for a Dead by Daylight Match',
    description:
      'Players share a simple pre-match checklist covering settings, game updates, product status and practice before a Dead by Daylight session.',
  },
  'aim-modules': {
    title: 'Forum: Practicing Aim and Crosshair Placement',
    description:
      'A practical discussion about crosshair placement, sensitivity and short aim drills that can help Dead by Daylight players feel more consistent.',
  },
  'aim-drill-host': {
    title: 'Forum: Squad Route Practice',
    description:
      'Review one familiar Dead by Daylight map with clear callouts before changing settings. Forum tips cover player awareness and listed aim options.',
  },
  'esp-include': {
    title: 'Forum: Reading the Dead by Daylight HUD',
    description:
      'Players discuss useful HUD details, team indicators and keeping the screen clear during busy Dead by Daylight fights.',
  },
  'esp-setup': {
    title: 'Forum: First ESP Overlay Setup',
    description:
      'Loader order, opacity, distance caps & squad filters—first-time Dead by Daylight ESP layout advice before you grow on public servers.',
  },
  'fov-settings': {
    title: 'Forum: Aim Assist FOV That Feels Natural',
    description:
      'Compare the FOV circle and smoothing controls named in the Dead by Daylight Pro listing. Check current settings and availability before use.',
  },
  'aim-smooth': {
    title: 'Forum: Aim Assist Smoothing Explained',
    description:
      'What smoothing sliders do for Dead by Daylight aim assist—delay, humanization & report hygiene when testing private loaders.',
  },
  'shot-timing-drill': {
    title: 'Forum: Melee Timing Drills in PvP',
    description:
      'Discuss timing and control settings for Dead by Daylight. Check the current product list for supported options and remember that account risk remains.',
  },
  'elite-tools': {
    title: 'Forum: Choosing Tools for Your Play Style',
    description:
      'A community discussion about checking current features and choosing settings that fit your Dead by Daylight play style.',
  },
  'lite-pro': {
    title: 'Forum: Dead by Daylight Settings in Plain English',
    description:
      'Straightforward tips for reviewing product details, match settings and account safety before playing Dead by Daylight.',
  },
  'skin-info': {
    title: 'Forum: Skin Changer Expectations',
    description:
      'Client preview vs online cosmetics—how Dead by Daylight skin changer checkout works & what streams still show on recordings.',
  },
  'anti-cheat-init': {
    title: 'Forum: anti-cheat Init Failed on Dead by Daylight?',
    description:
      'anti-cheat startup errors—repair steps before assuming HWID ban or buying spoofer tools you may not need on PC.',
  },
  'ext-loader': {
    title: 'Forum: External Dead by Daylight Loader FAQ',
    description:
      'External loader basics—overlay process, portal updates after patches & why official delivery beats random forum links.',
  },
  'stream-check': {
    title: 'Forum: Hide ESP from OBS',
    description:
      'Stream proof tests for Dead by Daylight ESP—OBS, Discord share & capture cards before you go live with overlays enabled.',
  },
  'hwid-check': {
    title: 'Forum: HWID Ban — Spoofer or New PC?',
    description:
      'Hardware flag symptoms, spoofer setup order & when to open HWID tickets after anti-cheat bans on Dead by Daylight.',
  },
  'pre-install': {
    title: 'Forum: Read This Before Installing',
    description:
      'Pre-install checklist—loader status, tier pick, anti-cheat acceptance & avoiding leaked loader downloads before first inject.',
  },
  'choose-tier': {
    title: 'Forum: Which Dead by Daylight Tier to Buy?',
    description:
      'Compare Lite player awareness with the Pro aim options listed for Dead by Daylight, then check current product status before checkout.',
  },
};

export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  const raidCopy = forumCopy[slug];
  if (raidCopy?.title && raidCopy.excerpt) {
    return {
      title: `${raidCopy.title} | Dead by Daylight Forum`,
      description: raidCopy.excerpt,
    };
  }
  return FORUM_POST_META[slug];
}
