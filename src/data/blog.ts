export type { BlogBlock, BlogPostFull } from './blog/types';
export { blogPosts as rawBlogPosts } from './blog/posts';

import { blogPosts as rawBlogPosts } from './blog/posts';
import {
  altForBlogCoverPath,
  defaultBlogCoverAlt,
  resolveBlogGuideCover,
} from './blog/covers';
import { ARTICLE_EXPANSIONS } from './blog/articleExpansions';
import { EDITORIAL_ADDITIONS } from './blog/editorialAdditions';
import { EDITORIAL_FINISHES } from './blog/editorialFinishes';
import { DETAILED_GUIDES } from './blog/detailedGuides';
import { KEYWORD_TOPIC_ADDITIONS } from './blog/keywordTopicAdditions';
import { getEffectiveReadTime } from './blog/meta';
import { oncehumanGuideFor } from './blog/oncehumanGuides';
import { replacementGuideFor, REPLACEMENT_GUIDE_SLUGS } from './blog/replacementGuidePosts';
import { oncehuman_KEYWORD_INTENT_NOTES } from './blog/oncehumanKeywordIntentNotes';
import { GUIDE_PRACTICE_NOTES, GUIDE_EXTRA_NOTES } from './blog/guidePracticeNotes';
import { PLAIN_LONGFORM_ADDITIONS } from './blog/plainLongformAdditions';
import type { BlogBlock } from './blog/types';

const tierNames = /\b(?:lite|pro)\b/i;
const longGuideTidyUp = new Set(['features', 'patch-day', 'buy-guide']);
const tierCompareAdvice = [
  'Keep your match setup focused on one goal. Use a short warm-up, watch the same angle, and change one setting at a time so you can tell what actually helped.',
  'For a useful practice session, pick one weapon and one situation you see often. Repeat it for a few rounds, then note what felt clear and what needs work.',
  'Before your next game, check your controls, current game version, and status notes. Save a simple baseline so you can return to it after a patch.',
  'In a team match, agree on a route and a short callout for danger. Clear communication and a readable screen make it easier to react together.',
];

function noTierComparison(text: string, post: { slug: string; tag: string }, heading = false, force = false, keepLength = true): string {
  const hasBothNames = /\blite\b/i.test(text) && /\bpro\b/i.test(text);
  if (!force && !hasBothNames && !/lite\s*(?:vs\.?|versus)\s*pro/i.test(text)) return text;
  if (force && !tierNames.test(text)) return text;
  if (heading) {
    if (/aim|target/i.test(post.slug)) return 'Practice aim with a repeatable drill';
    if (/map|loot/i.test(post.slug)) return 'Keep map information easy to read';
    if (/patch|status/i.test(post.slug)) return 'Check your setup after updates';
    return 'Build a setup that feels clear';
  }
  const hash = [...post.slug].reduce((sum, character) => sum + character.charCodeAt(0), 0);
  const advice = tierCompareAdvice[hash % tierCompareAdvice.length];
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [text];
  const kept = sentences.filter((sentence) => !tierNames.test(sentence));
  let rewritten = [...kept.map((sentence) => sentence.trim()), advice].filter(Boolean).join(' ');
  if (keepLength) {
    const practiceNotes = [
      'Repeat the same short drill so the result is easy to judge.',
      'If something feels off, pause and check your controls before changing more settings.',
      'Keep your team close and leave a clear route back to cover.',
      'Write down one thing to try next time and keep the rest familiar.',
    ];
    const targetWords = text.trim().split(/\s+/).filter(Boolean).length;
    let noteIndex = 0;
    while (rewritten.trim().split(/\s+/).filter(Boolean).length < targetWords) {
      rewritten += ` ${practiceNotes[noteIndex % practiceNotes.length]}`;
      noteIndex += 1;
    }
  }
  return rewritten;
}

function removeTierComparisons(post: (typeof rawBlogPosts)[number]): (typeof rawBlogPosts)[number] {
  const allCopy = [post.title, post.seoTitle ?? '', post.desc, ...post.body.map((block) => {
    if (block.type === 'ul') return block.items.join(' ');
    if (block.type === 'table') return [...block.headers, ...block.rows.flat()].join(' ');
    if (block.type === 'cta') return `${block.title} ${block.text}`;
    if (block.type === 'image') return `${block.alt} ${block.caption ?? ''}`;
    return block.text;
  }), ...(post.faqs ?? []).flatMap((faq) => [faq.q, faq.a])].join(' ');
  if (!/\blite\b/i.test(allCopy) || !/\bpro\b/i.test(allCopy)) return post;

  const clean = (text: string, heading = false, keepLength = true) => noTierComparison(text, post, heading, true, keepLength);
  const body = post.body.flatMap((block): BlogBlock[] => {
    if (block.type === 'h2' || block.type === 'h3') return [{ ...block, text: clean(block.text, true) }];
    if (block.type === 'p') return [{ ...block, text: clean(block.text) }];
    if (block.type === 'ul') return [{ ...block, items: block.items.map((item) => clean(item)) }];
    if (block.type === 'cta') return [{ ...block, title: clean(block.title, true), text: clean(block.text) }];
    if (block.type === 'table' && /\blite\b/i.test([...block.headers, ...block.rows.flat()].join(' ')) && /\bpro\b/i.test([...block.headers, ...block.rows.flat()].join(' '))) {
      return [{ type: 'p', text: clean([...block.headers, ...block.rows.flat()].join('. ')) }];
    }
    return [block];
  });
  const faqs = post.faqs?.map((faq) => ({ q: clean(faq.q, true, false), a: clean(faq.a) }));
  return {
    ...post,
    title: clean(post.title, true, false),
    seoTitle: post.seoTitle ? clean(post.seoTitle, true, false) : undefined,
    desc: clean(post.desc, false, false),
    body,
    ...(faqs ? { faqs } : {}),
  };
}

function enrichBlogPost(post: (typeof rawBlogPosts)[number]): (typeof rawBlogPosts)[number] {
  const base = replacementGuideFor(post) ?? oncehumanGuideFor(post) ?? post;
  const image = resolveBlogGuideCover(base.slug, base.image);
  const imageAlt = altForBlogCoverPath(image, base.title) || defaultBlogCoverAlt(base.title);
  const trimRepeatedAdditions = longGuideTidyUp.has(base.slug);
  const body = [
    ...base.body.filter((block) => block.type !== 'image'),
    ...(trimRepeatedAdditions ? [] : ARTICLE_EXPANSIONS[base.slug] ?? []),
    ...(trimRepeatedAdditions ? [] : EDITORIAL_ADDITIONS[base.slug]?.body ?? []),
    ...(trimRepeatedAdditions ? [] : EDITORIAL_FINISHES[base.slug] ?? []),
    ...(base.slug === 'buy-guide'
      ? (DETAILED_GUIDES[base.slug] ?? []).slice(0, 4)
      : base.slug === 'features'
        ? (DETAILED_GUIDES[base.slug] ?? []).slice(0, -2)
        : base.slug === 'patch-day'
          ? (DETAILED_GUIDES[base.slug] ?? []).slice(0, -4)
        : DETAILED_GUIDES[base.slug] ?? []),
    ...(KEYWORD_TOPIC_ADDITIONS[base.slug] ?? []),
    ...(PLAIN_LONGFORM_ADDITIONS[base.slug] ?? []),
  ];
  const faqs = [...(base.faqs ?? []), ...(EDITORIAL_ADDITIONS[base.slug]?.faqs ?? [])];
  const enriched = { ...base, image, imageAlt, body, faqs };
  const cleaned = removeTierComparisons(enriched);
  return { ...cleaned, readTime: getEffectiveReadTime(cleaned) };
}

/** All guides with on-domain covers and no inline duplicate images in body. */
export const blogPosts = rawBlogPosts.map(enrichBlogPost).map(removeTierComparisons).map((post) => {
  if (REPLACEMENT_GUIDE_SLUGS.has(post.slug)) {
    return { ...post, readTime: getEffectiveReadTime(post) };
  }
  const keywordNotes = oncehuman_KEYWORD_INTENT_NOTES[post.slug] ?? [];
  const note = GUIDE_PRACTICE_NOTES[post.slug];
  if (!note && keywordNotes.length === 0) {
    return { ...post, readTime: getEffectiveReadTime(post) };
  }
  const body: BlogBlock[] = [
    ...post.body,
    ...keywordNotes,
    ...(note ? [
      { type: 'h2' as const, text: 'Try this in your next session' },
      { type: 'p' as const, text: note },
    ] : []),
    ...(GUIDE_EXTRA_NOTES[post.slug] ? [{ type: 'p' as const, text: GUIDE_EXTRA_NOTES[post.slug] }] : []),
  ];
  const cleaned = removeTierComparisons({ ...post, body });
  return { ...cleaned, readTime: getEffectiveReadTime(cleaned) };
});

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllBlogSlugs() {
  const seen = new Set<string>();
  return blogPosts.reduce<string[]>((slugs, post) => {
    if (seen.has(post.slug)) return slugs;
    seen.add(post.slug);
    slugs.push(post.slug);
    return slugs;
  }, []);
}

/** Primary guides for featured slots — supporting posts remain fully indexable. */
export function isPrimaryBlogPost(post: (typeof blogPosts)[number]) {
  return !post.supportOf;
}

/** @deprecated use isPrimaryBlogPost for featured lists */
export function isIndexableBlogPost(post: (typeof blogPosts)[number]) {
  return isPrimaryBlogPost(post);
}

export function getFeaturedBlogPost() {
  const featured = blogPosts.find((p) => p.featured && isIndexableBlogPost(p));
  if (featured) return featured;
  return blogPosts.find(isIndexableBlogPost) ?? blogPosts[0];
}

export function getNonFeaturedBlogPosts() {
  const featured = getFeaturedBlogPost();
  return blogPosts.filter((p) => p.slug !== featured?.slug && isIndexableBlogPost(p));
}

export function getFeaturedBlogPosts(limit = 3) {
  const featured = getFeaturedBlogPost();
  const rest = blogPosts.filter((p) => p.slug !== featured?.slug && isIndexableBlogPost(p));
  return featured ? [featured, ...rest].slice(0, limit) : rest.slice(0, limit);
}

export function getRelatedBlogPosts(slug: string, limit = 3) {
  const current = getBlogPost(slug);
  if (!current) return [];

  const pool = blogPosts.filter((p) => p.slug !== slug && isIndexableBlogPost(p));
  const sameTag = pool.filter((p) => p.tag === current.tag);
  const others = pool.filter((p) => p.tag !== current.tag);
  return [...sameTag, ...others].slice(0, limit);
}

export function getBlogPostsBySlugs(slugs: string[]) {
  return slugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((post): post is NonNullable<typeof post> => post != null);
}

export function getRelatedBlogPostsForProduct(relatedSlugs: string[], limit = 6) {
  const curated = getBlogPostsBySlugs(relatedSlugs);
  if (curated.length >= limit) return curated.slice(0, limit);

  const used = new Set(curated.map((p) => p.slug));
  const fill = blogPosts.filter((p) => !used.has(p.slug));
  return [...curated, ...fill].slice(0, limit);
}

export function getBlogTags() {
  return [...new Set(blogPosts.map((p) => p.tag))].sort((a, b) => a.localeCompare(b));
}

export {
  getEffectivePublishDate,
  getEffectiveReadMinutes,
  getEffectiveReadTime,
} from './blog/meta';
export { getBlogContextNote, getBlogEditorOutro } from './blog/context-notes';

export function getBlogPostTimestamp(date: string) {
  return new Date(date).getTime();
}

export function getBlogReadMinutes(readTime: string) {
  const match = readTime.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}
