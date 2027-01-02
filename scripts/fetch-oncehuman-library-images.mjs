/**
 * Fetch oncehuman Supabase library images:
 * - Hero masters (homepage carousel): oncehuman library — refresh when FORCE_WF_HERO_FETCH=1.
 * - Blog / product galleries: same library — refresh when FORCE_WF_BLOG_FETCH=1.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = path.join(root, 'public', 'images', 'blog');
const widths = [320, 400, 512, 640, 960];

const oncehuman_BASE =
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/oncehuman';

const MASTERS = {
  tutorial: `${oncehuman_BASE}/a0f5bd09-1a27-4419-abd8-b568665f8a40/1794008121990-ksd4fl-arctic-cheats-how-to-setup-oncehuman-cheats-full-tutorial-ajh5udvmfaa-873x491-.webp`,
  captureOne: `${oncehuman_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866406963-t4fhr9-arcane-oncehuman-s1.webp`,
  captureTwo: `${oncehuman_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866391955-mn4li4-arcane-oncehuman-s2.webp`,
  captureThree: `${oncehuman_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866372473-d20cm3-arcane-oncehuman-s3.webp`,
  captureFour: `${oncehuman_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866348754-97lv7p-arcane-oncehuman-s4.webp`,
};

const HERO_FETCH_ALT = {
  tutorial: 'oncehuman cheat setup tutorial screenshot on PC',
  captureOne: 'Once Human trial screenshot with player overlay',
  captureTwo: 'Once Human player awareness screenshot',
  captureThree: 'Once Human HUD and marker screenshot',
  captureFour: 'Once Human product settings screenshot',
};

/** Homepage hero carousel */
const HERO_FETCH = [
  { id: 'oncehuman-hero-1', url: MASTERS.tutorial, alt: HERO_FETCH_ALT.tutorial },
  { id: 'oncehuman-hero-2', url: MASTERS.captureOne, alt: HERO_FETCH_ALT.captureOne },
  { id: 'oncehuman-hero-3', url: MASTERS.captureTwo, alt: HERO_FETCH_ALT.captureTwo },
  { id: 'oncehuman-hero-4', url: MASTERS.captureThree, alt: HERO_FETCH_ALT.captureThree },
  { id: 'oncehuman-hero-5', url: MASTERS.captureFour, alt: HERO_FETCH_ALT.captureFour },
];

/** Blogs, product slides — reuse hero masters */
const BLOG_FETCH = [
  { id: 'oncehuman-shot-1', url: MASTERS.tutorial, alt: HERO_FETCH_ALT.tutorial },
  { id: 'oncehuman-shot-2', url: MASTERS.captureOne, alt: HERO_FETCH_ALT.captureOne },
  { id: 'oncehuman-shot-3', url: MASTERS.captureTwo, alt: HERO_FETCH_ALT.captureTwo },
  { id: 'oncehuman-shot-4', url: MASTERS.captureThree, alt: HERO_FETCH_ALT.captureThree },
  { id: 'oncehuman-shot-5', url: MASTERS.captureFour, alt: HERO_FETCH_ALT.captureFour },
  { id: 'oncehuman-shot-6', url: MASTERS.captureThree, alt: HERO_FETCH_ALT.captureThree },
  { id: 'oncehuman-shot-7', url: MASTERS.captureTwo, alt: HERO_FETCH_ALT.captureTwo },
];

/** Product hub feature cards */
const GALLERY_FETCH = [
  { id: 'oncehuman-gallery-1', url: MASTERS.captureOne, alt: HERO_FETCH_ALT.captureOne },
  { id: 'oncehuman-gallery-2', url: MASTERS.captureTwo, alt: HERO_FETCH_ALT.captureTwo },
  { id: 'oncehuman-gallery-3', url: MASTERS.captureThree, alt: HERO_FETCH_ALT.captureThree },
];

fs.mkdirSync(blogDir, { recursive: true });

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function writeDerivatives(item, buf, sharp) {
  const master = path.join(blogDir, `${item.id}.webp`);
  await sharp(buf).webp({ quality: 82, effort: 6 }).toFile(master);
  await sharp(buf)
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .webp({ quality: 78 })
    .toFile(path.join(blogDir, `${item.id}-og.webp`));
  for (const width of widths) {
    await sharp(buf)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 68 })
      .toFile(path.join(blogDir, `${item.id}-${width}.webp`));
  }
}

async function fetchSet(list, { skipIfPresent, label }) {
  const { default: sharp } = await import('sharp');
  for (const item of list) {
    const master = path.join(blogDir, `${item.id}.webp`);
    if (skipIfPresent && fs.existsSync(master)) {
      process.stdout.write(`${item.id} (cached) `);
      continue;
    }
    process.stdout.write(item.id);
    const buf = await download(item.url);
    await writeDerivatives(item, buf, sharp);
    process.stdout.write(' ok ');
  }
  console.log(`\n${label}`);
}

const forceBlog = process.env.FORCE_WF_BLOG_FETCH === '1' || process.env.FORCE_OW2_FETCH === '1';
const forceHero = process.env.FORCE_WF_HERO_FETCH === '1' || process.env.FORCE_OW2_FETCH === '1';

const heroMissing = HERO_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (heroMissing || forceHero) {
  await fetchSet(HERO_FETCH, { skipIfPresent: false, label: `Hero carousel (${HERO_FETCH.length} shots).` });
} else {
  console.log('Hero masters present; set FORCE_WF_HERO_FETCH=1 to refresh.');
}

const blogMissing = BLOG_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (blogMissing || forceBlog) {
  await fetchSet(BLOG_FETCH, { skipIfPresent: false, label: `Blog WF library (${BLOG_FETCH.length} shots).` });
} else {
  console.log('Blog WF masters present; set FORCE_WF_BLOG_FETCH=1 to refresh from Supabase.');
}

const galleryMissing = GALLERY_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (galleryMissing || forceBlog) {
  await fetchSet(GALLERY_FETCH, { skipIfPresent: false, label: `Gallery WF shots (${GALLERY_FETCH.length}).` });
} else {
  console.log('Gallery masters present; set FORCE_WF_BLOG_FETCH=1 to refresh.');
}

/** Remove stale blog files not in operator or blog sets. */
const keep = new Set([
  ...HERO_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
  ...BLOG_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
  ...GALLERY_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
]);

let pruned = 0;
for (const name of fs.readdirSync(blogDir)) {
  if (!/\.webp$/i.test(name)) continue;
  if (keep.has(name)) continue;
  if (!name.startsWith('oncehuman-')) continue;
  fs.unlinkSync(path.join(blogDir, name));
  pruned++;
}
console.log(`Pruned ${pruned} unused blog derivative(s).`);
