/**
 * Generates brand assets and clearly labelled placeholder images:
 *   public/favicon.svg, favicon-32.png, apple-touch-icon.png
 *   public/images/social/og-default.jpg   (1200×630 social preview)
 *   public/images/<group>/placeholder-*.svg
 *
 * Run with `npm run brand-assets`. Outputs are committed; re-run only to change them.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..', 'public');
const palette = {
  ivory: '#F7F0E8',
  champagne: '#E8D3BA',
  gold: '#B39773',
  taupe: '#927968',
  espresso: '#30211B',
  ink: '#171413',
};
const serif = "Georgia, 'Times New Roman', serif";
const sans = "'Helvetica Neue', Helvetica, Arial, sans-serif";

interface Placeholder {
  file: string;
  width: number;
  height: number;
  label: string;
  dark?: boolean;
  /** Vertical position of the label, 0–1. The hero's sits high, clear of the overlaid text. */
  labelY?: number;
}

const placeholders: Placeholder[] = [
  {
    file: 'hero/placeholder-hero.svg',
    width: 1200,
    height: 1600,
    label: 'Hero photograph',
    dark: true,
    labelY: 0.3,
  },
  {
    file: 'profile/placeholder-portrait.svg',
    width: 1200,
    height: 1500,
    label: 'Portrait photograph',
  },
  {
    file: 'exclusive/placeholder-exclusive.svg',
    width: 1200,
    height: 1600,
    label: 'Exclusive page photograph',
    dark: true,
  },
  { file: 'wishlist/placeholder-bag.svg', width: 800, height: 1000, label: 'Gift: dream bag' },
  {
    file: 'wishlist/placeholder-scent.svg',
    width: 800,
    height: 1000,
    label: 'Gift: favourite scent',
  },
  {
    file: 'wishlist/placeholder-silk.svg',
    width: 800,
    height: 1000,
    label: 'Gift: something silky',
  },
  { file: 'wishlist/placeholder-flowers.svg', width: 800, height: 1000, label: 'Gift: flowers' },
  { file: 'wishlist/placeholder-coffee.svg', width: 800, height: 1000, label: 'Gift: coffee date' },
];

function placeholderSvg({ width: w, height: h, label, dark, labelY = 0.5 }: Placeholder): string {
  const [top, bottom] = dark ? [palette.taupe, palette.ink] : [palette.champagne, palette.taupe];
  const unit = w / 100;
  // A tall arch: an editorial frame that reads as "photograph goes here".
  const archW = w * 0.56;
  const archX = (w - archW) / 2;
  const archTop = h * 0.2;
  const archBottom = h * 0.8;
  const r = archW / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0" stop-color="${top}"/>
      <stop offset="1" stop-color="${bottom}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.32" r="0.6">
      <stop offset="0" stop-color="${palette.ivory}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${palette.ivory}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <path d="M${archX} ${archBottom} V${archTop + r} A${r} ${r} 0 0 1 ${archX + archW} ${archTop + r} V${archBottom} Z"
        fill="none" stroke="${palette.ivory}" stroke-opacity="0.55" stroke-width="${unit * 0.18}"/>
  <g fill="${palette.ivory}" text-anchor="middle">
    <text x="${w / 2}" y="${h * labelY}" font-family="${sans}" font-size="${unit * 2.6}" letter-spacing="${unit * 0.9}">PLACEHOLDER</text>
    <text x="${w / 2}" y="${h * labelY + unit * 7}" font-family="${serif}" font-style="italic" font-size="${unit * 4.6}">${label}</text>
    <text x="${w / 2}" y="${h * labelY + unit * 12}" font-family="${sans}" font-size="${unit * 2}" fill-opacity="0.8">${w} × ${h}</text>
  </g>
</svg>
`;
}

function socialSvg(): string {
  const w = 1200;
  const h = 630;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="glow" cx="0.5" cy="0.45" r="0.75">
      <stop offset="0" stop-color="${palette.espresso}"/>
      <stop offset="1" stop-color="${palette.ink}"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <rect x="36" y="36" width="${w - 72}" height="${h - 72}" fill="none" stroke="${palette.gold}" stroke-opacity="0.5" stroke-width="1.5"/>
  <g text-anchor="middle">
    <text x="${w / 2}" y="292" font-family="${serif}" font-size="104" fill="${palette.ivory}" letter-spacing="2">She’s Offline</text>
    <line x1="${w / 2 - 40}" y1="342" x2="${w / 2 + 40}" y2="342" stroke="${palette.gold}" stroke-width="1.5"/>
    <text x="${w / 2}" y="412" font-family="${serif}" font-style="italic" font-size="40" fill="${palette.champagne}">A little more of my world.</text>
  </g>
</svg>
`;
}

function iconSvg(size: number, background: string, foreground: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${background}"/>
  <text x="32" y="46" text-anchor="middle" font-family="${serif}" font-style="italic" font-size="42" fill="${foreground}">S</text>
</svg>
`;
}

async function write(relative: string, data: string | Buffer) {
  const target = path.join(root, relative);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, data);
  console.log(`  ${path.relative(process.cwd(), target)}`);
}

console.log('Generating brand assets:');
for (const placeholder of placeholders) {
  await write(path.join('images', placeholder.file), placeholderSvg(placeholder));
}
await write(
  'images/social/og-default.jpg',
  await sharp(Buffer.from(socialSvg())).jpeg({ quality: 88, mozjpeg: true }).toBuffer(),
);
await write('favicon.svg', iconSvg(64, palette.ink, palette.ivory));
await write(
  'favicon-32.png',
  await sharp(Buffer.from(iconSvg(32, palette.ink, palette.ivory)))
    .png()
    .toBuffer(),
);
await write(
  'apple-touch-icon.png',
  await sharp(Buffer.from(iconSvg(180, palette.ink, palette.ivory)))
    .png()
    .toBuffer(),
);
