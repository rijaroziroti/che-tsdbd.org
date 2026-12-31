/**
 * Fetch dbd Supabase library images:
 * - Hero masters (homepage carousel): dbd library — refresh when FORCE_WF_HERO_FETCH=1.
 * - Blog / product galleries: same library — refresh when FORCE_WF_BLOG_FETCH=1.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = path.join(root, 'public', 'images', 'blog');
const widths = [320, 400, 512, 640, 960];

const dbd_BASE =
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/dbd';

const MASTERS = {
  tutorial: `${dbd_BASE}/a0f5bd09-1a27-4419-abd8-b568665f8a40/1794008121990-ksd4fl-arctic-cheats-how-to-setup-dbd-cheats-full-tutorial-ajh5udvmfaa-873x491-.webp`,
  captureOne: `${dbd_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866406963-t4fhr9-arcane-dbd-s1.webp`,
  captureTwo: `${dbd_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866391955-mn4li4-arcane-dbd-s2.webp`,
  captureThree: `${dbd_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866372473-d20cm3-arcane-dbd-s3.webp`,
  captureFour: `${dbd_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793866348754-97lv7p-arcane-dbd-s4.webp`,
};

const HERO_FETCH_ALT = {
  tutorial: 'dbd cheat setup tutorial screenshot on PC',
  captureOne: 'Dead by Daylight trial screenshot with player overlay',
  captureTwo: 'Dead by Daylight player awareness screenshot',
  captureThree: 'Dead by Daylight HUD and marker screenshot',
  captureFour: 'Dead by Daylight product settings screenshot',
};

/** Homepage hero carousel */
const HERO_FETCH = [
  { id: 'dbd-hero-1', url: MASTERS.tutorial, alt: HERO_FETCH_ALT.tutorial },
  { id: 'dbd-hero-2', url: MASTERS.captureOne, alt: HERO_FETCH_ALT.captureOne },
  { id: 'dbd-hero-3', url: MASTERS.captureTwo, alt: HERO_FETCH_ALT.captureTwo },
  { id: 'dbd-hero-4', url: MASTERS.captureThree, alt: HERO_FETCH_ALT.captureThree },
  { id: 'dbd-hero-5', url: MASTERS.captureFour, alt: HERO_FETCH_ALT.captureFour },
];

/** Blogs, product slides — reuse hero masters */
const BLOG_FETCH = [
  { id: 'dbd-shot-1', url: MASTERS.tutorial, alt: HERO_FETCH_ALT.tutorial },
  { id: 'dbd-shot-2', url: MASTERS.captureOne, alt: HERO_FETCH_ALT.captureOne },
  { id: 'dbd-shot-3', url: MASTERS.captureTwo, alt: HERO_FETCH_ALT.captureTwo },
  { id: 'dbd-shot-4', url: MASTERS.captureThree, alt: HERO_FETCH_ALT.captureThree },
  { id: 'dbd-shot-5', url: MASTERS.captureFour, alt: HERO_FETCH_ALT.captureFour },
  { id: 'dbd-shot-6', url: MASTERS.captureThree, alt: HERO_FETCH_ALT.captureThree },
  { id: 'dbd-shot-7', url: MASTERS.captureTwo, alt: HERO_FETCH_ALT.captureTwo },
];

/** Product hub feature cards */
const GALLERY_FETCH = [
  { id: 'dbd-gallery-1', url: MASTERS.captureOne, alt: HERO_FETCH_ALT.captureOne },
  { id: 'dbd-gallery-2', url: MASTERS.captureTwo, alt: HERO_FETCH_ALT.captureTwo },
  { id: 'dbd-gallery-3', url: MASTERS.captureThree, alt: HERO_FETCH_ALT.captureThree },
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
  if (!name.startsWith('dbd-')) continue;
  fs.unlinkSync(path.join(blogDir, name));
  pruned++;
}
console.log(`Pruned ${pruned} unused blog derivative(s).`);
