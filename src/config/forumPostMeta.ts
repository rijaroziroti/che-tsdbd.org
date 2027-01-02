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
      'Which Once Human settings carry into a live session? Buyers compare HUD, controls, and practice options before enabling listed overlays.',
  },
  'practice-console': {
    title: 'Forum: Controls Before Aim Modules',
    description:
      'Set camera controls, bindings, and a baseline before testing Once Human aim options. Compare profiles and read the current module list.',
  },
  'aim-drill-safe': {
    title: 'Forum: Practice Range Before Live Raids',
    description:
      'Practice timing and controls before a Once Human match. Share notes about low-risk drills and current product settings.',
  },
  'after-patch': {
    title: 'Forum: After an Once Human Update',
    description:
      'Post-patch checklist—game files, bindings, loader status & when to pause Once Human cheats until the status page shows Online again.',
  },
  'lite-or-pro': {
    title: 'Forum: Preparing for a Once Human Match',
    description:
      'Players share a simple pre-match checklist covering settings, game updates, product status and practice before a Once Human session.',
  },
  'aim-modules': {
    title: 'Forum: Practicing Aim and Crosshair Placement',
    description:
      'A practical discussion about crosshair placement, sensitivity and short aim drills that can help Once Human players feel more consistent.',
  },
  'aim-drill-host': {
    title: 'Forum: Squad Route Practice',
    description:
      'Review one familiar Once Human map with clear callouts before changing settings. Forum tips cover player awareness and listed aim options.',
  },
  'esp-include': {
    title: 'Forum: Reading the Once Human HUD',
    description:
      'Players discuss useful HUD details, team indicators and keeping the screen clear during busy Once Human fights.',
  },
  'esp-setup': {
    title: 'Forum: First ESP Overlay Setup',
    description:
      'Loader order, opacity, distance caps & squad filters—first-time Once Human ESP layout advice before you grow on public servers.',
  },
  'fov-settings': {
    title: 'Forum: Aim Assist FOV That Feels Natural',
    description:
      'Compare the FOV circle and smoothing controls named in the Once Human Pro listing. Check current settings and availability before use.',
  },
  'aim-smooth': {
    title: 'Forum: Aim Assist Smoothing Explained',
    description:
      'What smoothing sliders do for Once Human aim assist—delay, humanization & report hygiene when testing private loaders.',
  },
  'shot-timing-drill': {
    title: 'Forum: Melee Timing Drills in PvP',
    description:
      'Discuss timing and control settings for Once Human. Check the current product list for supported options and remember that account risk remains.',
  },
  'elite-tools': {
    title: 'Forum: Choosing Tools for Your Play Style',
    description:
      'A community discussion about checking current features and choosing settings that fit your Once Human play style.',
  },
  'lite-pro': {
    title: 'Forum: Once Human Settings in Plain English',
    description:
      'Straightforward tips for reviewing product details, match settings and account safety before playing Once Human.',
  },
  'skin-info': {
    title: 'Forum: Skin Changer Expectations',
    description:
      'Client preview vs online cosmetics—how Once Human skin changer checkout works & what streams still show on recordings.',
  },
  'anti-cheat-init': {
    title: 'Forum: anti-cheat Init Failed on Once Human?',
    description:
      'anti-cheat startup errors—repair steps before assuming HWID ban or buying spoofer tools you may not need on PC.',
  },
  'ext-loader': {
    title: 'Forum: External Once Human Loader FAQ',
    description:
      'External loader basics—overlay process, portal updates after patches & why official delivery beats random forum links.',
  },
  'stream-check': {
    title: 'Forum: Hide ESP from OBS',
    description:
      'Stream proof tests for Once Human ESP—OBS, Discord share & capture cards before you go live with overlays enabled.',
  },
  'hwid-check': {
    title: 'Forum: HWID Ban — Spoofer or New PC?',
    description:
      'Hardware flag symptoms, spoofer setup order & when to open HWID tickets after anti-cheat bans on Once Human.',
  },
  'pre-install': {
    title: 'Forum: Read This Before Installing',
    description:
      'Pre-install checklist—loader status, tier pick, anti-cheat acceptance & avoiding leaked loader downloads before first inject.',
  },
  'choose-tier': {
    title: 'Forum: Which Once Human Tier to Buy?',
    description:
      'Compare Lite player awareness with the Pro aim options listed for Once Human, then check current product status before checkout.',
  },
};

export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  const raidCopy = forumCopy[slug];
  if (raidCopy?.title && raidCopy.excerpt) {
    return {
      title: `${raidCopy.title} | Once Human Forum`,
      description: raidCopy.excerpt,
    };
  }
  return FORUM_POST_META[slug];
}
