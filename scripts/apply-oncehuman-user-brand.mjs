import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const logoPath = path.join(root, 'public/user-logo.png');
const svgPath = path.join(root, 'public/logo.svg');
const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><image href="/user-logo.png" width="512" height="512"/></svg>');
fs.writeFileSync(svgPath, svg);
const imageDir = path.join(root, 'public/images');

await sharp(logoPath).resize(512, 512, { fit: 'contain' }).png().toFile(path.join(root, 'public/logo.png'));
await sharp(logoPath).resize(256, 256, { fit: 'contain' }).png().toFile(path.join(imageDir, 'oncehuman-user-logo.png'));
await sharp(logoPath).resize(256, 256, { fit: 'contain' }).png().toFile(path.join(imageDir, 'oncehuman-mark-transparent.png'));
await sharp(logoPath).resize(256, 256, { fit: 'contain' }).png().toFile(path.join(root, 'public/forum-logo.png'));
await sharp(logoPath).resize(256, 256, { fit: 'contain' }).webp({ quality: 88 }).toFile(path.join(root, 'public/forum-logo.webp'));

for (const size of [16, 32, 48, 192, 512]) {
  await sharp(logoPath).resize(size, size, { fit: 'contain' }).png().toFile(path.join(root, `public/favicon-${size}.png`));
}
await sharp(logoPath).resize(180, 180, { fit: 'contain' }).png().toFile(path.join(root, 'public/apple-touch-icon.png'));
await sharp(logoPath).resize(192, 192, { fit: 'contain' }).png().toFile(path.join(root, 'public/android-chrome-192.png'));
await sharp(logoPath).resize(512, 512, { fit: 'contain' }).png().toFile(path.join(root, 'public/android-chrome-512.png'));
await sharp(logoPath).resize(192, 192, { fit: 'contain' }).png().toFile(path.join(root, 'public/android-chrome-192x192.png'));
await sharp(logoPath).resize(512, 512, { fit: 'contain' }).png().toFile(path.join(root, 'public/android-chrome-512x512.png'));
await sharp(logoPath).resize(32, 32, { fit: 'contain' }).png().toFile(path.join(root, 'public/favicon.png'));
await sharp(logoPath).resize(32, 32, { fit: 'contain' }).png().toFile(path.join(root, 'public/favicon-gun.png'));
await sharp(logoPath).resize(32, 32, { fit: 'contain' }).png().toFile(path.join(root, 'public/favicon-oncehuman.png'));
const icoPng = await sharp(logoPath).resize(32, 32, { fit: 'contain' }).png().toBuffer();
const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(1, 4);
icoHeader.writeUInt8(32, 6);
icoHeader.writeUInt8(32, 7);
icoHeader.writeUInt16LE(1, 10);
icoHeader.writeUInt16LE(32, 12);
icoHeader.writeUInt32LE(icoPng.length, 14);
icoHeader.writeUInt32LE(22, 18);
fs.writeFileSync(path.join(root, 'public/favicon.ico'), Buffer.concat([icoHeader, icoPng]));

for (const name of [
  'oncehuman-gun-cutout.png', 'oncehuman-gun-logo.png', 'oncehuman-logo-cutout.png',
  'oncehuman-logo-transparent.png', 'oncehuman-logo.png', 'oncehuman-round-logo.png',
  'nav-oncehuman-brand.png', 'favicon-source.png',
]) {
  await sharp(logoPath).resize(256, 256, { fit: 'contain' }).png().toFile(path.join(imageDir, name));
}
await sharp(logoPath).resize(256, 256, { fit: 'contain' }).png().toFile(path.join(imageDir, 'oncehuman-navbar-gun.png'));
await sharp(logoPath).resize(256, 256, { fit: 'contain' }).webp({ quality: 88 }).toFile(path.join(imageDir, 'oncehuman-navbar-gun.webp'));
await sharp(logoPath).resize(512, 512, { fit: 'contain' }).png().toFile(path.join(imageDir, 'nav-oncehuman-brand.png'));
await sharp(logoPath).resize(512, 512, { fit: 'contain' }).webp({ quality: 88 }).toFile(path.join(imageDir, 'nav-oncehuman-brand.webp'));
await sharp(logoPath).resize(960, 240, { fit: 'contain', background: '#101820' }).webp({ quality: 88 }).toFile(path.join(imageDir, 'oncehuman-navbar-logo.webp'));
fs.copyFileSync(svgPath, path.join(imageDir, 'oncehuman-brand.svg'));
fs.copyFileSync(svgPath, path.join(root, 'public/favicon.svg'));
console.log('Generated oncehuman brand assets from public/user-logo.png');
