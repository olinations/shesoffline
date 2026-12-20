/**
 * Prepares real photographs for the site.
 *
 *   1. Put originals in images-src/<group>/  (group = hero, profile, wishlist, exclusive, social)
 *   2. npm run images
 *   3. Paste the printed optimized(...) line into src/config/images.ts and write the alt text.
 *
 * For each image this writes AVIF + WebP renditions at several widths to
 * public/images/<group>/<name>-<width>.<ext>. EXIF, GPS and all other metadata are
 * removed (orientation is applied first), then every output is re-read to verify that.
 * images-src/ is git-ignored, so originals with metadata are never committed.
 */
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const projectRoot = path.resolve(import.meta.dirname, '..');
const sourceRoot = path.join(projectRoot, 'images-src');
const outputRoot = path.join(projectRoot, 'public', 'images');
const WIDTHS = [480, 800, 1200, 1600];
const INPUT = /\.(jpe?g|png|webp|tiff?|avif)$/i;

function slug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

async function assertNoMetadata(file: string) {
  const meta = await sharp(file).metadata();
  if (meta.exif || meta.xmp || meta.iptc) {
    throw new Error(`Metadata still present in ${file}. Do not publish it.`);
  }
}

const groups = await readdir(sourceRoot, { withFileTypes: true }).catch(() => {
  console.error('No images-src/ folder. Create images-src/<group>/ and add photographs first.');
  process.exit(1);
});

let processed = 0;
for (const group of groups.filter((entry) => entry.isDirectory())) {
  const files = (await readdir(path.join(sourceRoot, group.name))).filter((f) => INPUT.test(f));
  for (const file of files) {
    const input = path.join(sourceRoot, group.name, file);
    const base = slug(path.parse(file).name);
    const outDir = path.join(outputRoot, group.name);
    await mkdir(outDir, { recursive: true });

    // .rotate() bakes EXIF orientation into the pixels before metadata is discarded.
    const oriented = sharp(input).rotate();
    const { width: originalWidth = 0, height: originalHeight = 0 } = await sharp(
      await oriented.clone().toBuffer(),
    ).metadata();
    // Standard widths up to the original, plus the original itself so no detail is lost.
    const widths = WIDTHS.filter((w) => w < originalWidth);
    widths.push(originalWidth);

    for (const width of widths) {
      const resized = oriented.clone().resize({ width, withoutEnlargement: true });
      const avif = path.join(outDir, `${base}-${width}.avif`);
      const webp = path.join(outDir, `${base}-${width}.webp`);
      await resized.clone().avif({ quality: 72, effort: 6 }).toFile(avif);
      await resized.clone().webp({ quality: 88, effort: 6 }).toFile(webp);
      await assertNoMetadata(avif);
      await assertNoMetadata(webp);
    }

    const largest = Math.max(...widths);
    const height = Math.round((originalHeight / originalWidth) * largest);
    console.log(
      `${group.name}/${file} → ${widths.length} sizes, metadata removed\n` +
        `  optimized('/images/${group.name}/${base}', [${widths.join(', ')}], ${largest}, ${height}, 'DESCRIBE THE PHOTO'),\n`,
    );
    processed += 1;
  }
}

console.log(processed ? `Done: ${processed} image(s).` : 'No images found in images-src/<group>/.');
