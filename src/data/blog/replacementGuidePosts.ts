import type { BlogBlock, BlogPostFull } from './types';
import { resolveBlogGuideCover } from './covers';

type ReplacementGuide = { title: string; description: string; body: BlogBlock[]; faqs: { q: string; a: string }[] };

const replacementGuides: Record<string, ReplacementGuide> = {
  'runner-roles': {
    title: 'Dead by Daylight Survivor Roles and Teamwork',
    description: 'Simple teamwork tips for survivors, from sharing information to deciding when to help a teammate.',
    body: [
      { type: 'p', text: 'Good survivor teamwork starts with clear information. Let teammates know where the killer is when you can, and avoid drawing the chase toward someone working on an objective.' },
      { type: 'h2', text: 'Share useful information' },
      { type: 'p', text: 'Keep callouts short and specific. A quick update about a chase or an unsafe area is easier to act on than a long explanation.' },
      { type: 'h2', text: 'Help without crowding' },
      { type: 'p', text: 'Before a rescue, consider whether the killer is nearby and whether another survivor is already moving in. Coordinate so the team can keep pressure on objectives.' },
    ],
    faqs: [{ q: 'Should every survivor go for a rescue?', a: 'No. Coordinate first and consider the killer’s position so the team does not leave every objective unattended.' }],
  },
  elite: {
    title: 'Dead by Daylight Legacy Product Information',
    description: 'Legacy product names may be outdated. Check the current Dead by Daylight product pages for available options.',
    body: [
      { type: 'p', text: 'Older product names and screenshots can remain in saved links after a listing changes. Check the current product page for the options that are available today.' },
      { type: 'h2', text: 'Confirm current availability' },
      { type: 'p', text: 'Review the live feature list and status page before making a decision. Treat any setting that is not listed as unavailable.' },
    ],
    faqs: [{ q: 'Is the legacy tier still available?', a: 'Use the current product page to confirm which tiers are offered. Older references may no longer be current.' }],
  },
  free: {
    title: 'Free Dead by Daylight Cheat Downloads: Safety Basics',
    description: 'Take care with unknown downloads, protect your login details, and verify product claims before installing anything.',
    body: [
      { type: 'p', text: 'Be cautious with files shared through unfamiliar sites or messages. A familiar game logo or a positive comment does not prove a download is safe or current.' },
      { type: 'h2', text: 'Protect your account' },
      { type: 'p', text: 'Do not enter your Steam password, recovery code, or payment details into an untrusted page. Use official account support if you think your details were exposed.' },
      { type: 'h2', text: 'Check claims against current information' },
      { type: 'p', text: 'Compare feature claims with the current product listing and status page. Avoid downloads that promise guaranteed account safety or an unban.' },
    ],
    faqs: [{ q: 'Can a free download guarantee safety?', a: 'No. A download’s price or marketing does not guarantee that it is safe, compatible, or free of account risk.' }],
  },
  'are-dbd-cheats-safe': {
    title: 'Dead by Daylight Cheats and Account Risk',
    description: 'Understand the risks, check current product information, and remember that no tool can guarantee account safety.',
    body: [
      { type: 'p', text: 'Using third-party tools can put an account at risk. Compatibility updates may reduce some technical problems, but they cannot guarantee that an account will avoid action.' },
      { type: 'h2', text: 'Check current information' },
      { type: 'p', text: 'Review the product listing and status page before launch. Do not rely on old screenshots, forum posts, or claims of permanent protection.' },
      { type: 'h2', text: 'Keep expectations realistic' },
      { type: 'p', text: 'A hardware identifier tool cannot guarantee protection from a ban, and no third-party tool can reverse an account sanction. Use official support for account questions.' },
    ],
    faqs: [{ q: 'Can any tool guarantee my account is safe?', a: 'No. Every third-party tool carries risk, and no tool can guarantee complete protection from account action.' }],
  },
};

export const REPLACEMENT_GUIDE_SLUGS = new Set(Object.keys(replacementGuides));

export function replacementGuideFor(post: BlogPostFull): BlogPostFull | null {
  const guide = replacementGuides[post.slug];
  if (!guide) return null;
  return {
    ...post,
    title: guide.title,
    seoTitle: guide.title,
    desc: guide.description,
    image: resolveBlogGuideCover(post.slug, post.image),
    imageAlt: `Dead by Daylight gameplay image for ${guide.title}`,
    readTime: '4 min read',
    body: guide.body,
    faqs: guide.faqs,
  };
}
