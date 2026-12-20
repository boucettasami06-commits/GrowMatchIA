/**
 * Pipeline d'images Madriz
 * ------------------------------------------------------------
 * Source  : photos-originals/<catégorie>/<nom>.(jpg|png|webp)
 * Sortie  : public/images/madriz/<catégorie>/<nom>-<largeur>.(avif|webp)
 * Manifeste : src/data/images.json (dimensions, largeurs, placeholder flou)
 *
 * Pour ajouter / remplacer une photo : déposer l'original dans le bon
 * sous-dossier de photos-originals/, puis lancer `npm run images`.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'photos-originals');
const OUT = path.join(ROOT, 'public/images/madriz');
const MANIFEST = path.join(ROOT, 'src/data/images.json');
const WIDTHS = [480, 800, 1200, 1600, 2200];
const EXT = /\.(jpe?g|png|webp)$/i;

const manifest = {};
const cats = (await fs.readdir(SRC, { withFileTypes: true })).filter((d) => d.isDirectory());

for (const cat of cats) {
  const dir = path.join(SRC, cat.name);
  await fs.mkdir(path.join(OUT, cat.name), { recursive: true });
  for (const file of (await fs.readdir(dir)).filter((f) => EXT.test(f)).sort()) {
    const name = file.replace(EXT, '');
    const input = path.join(dir, file);
    const base = sharp(input).rotate(); // respecte l'orientation EXIF
    const { width, height } = await base.metadata().then(async (m) => {
      // dimensions après rotation EXIF
      const buf = await sharp(input).rotate().toBuffer({ resolveWithObject: true });
      return { width: buf.info.width, height: buf.info.height };
    });
    const widths = WIDTHS.filter((w) => w < width);
    if (!widths.length || width - widths[widths.length - 1] > 200) widths.push(width);
    const srcTime = (await fs.stat(input)).mtimeMs;
    for (const w of widths) {
      const stemCheck = path.join(OUT, cat.name, `${name}-${w}.webp`);
      const done = await fs.stat(stemCheck).then((s) => s.mtimeMs > srcTime).catch(() => false);
      if (done) continue; // déjà généré et à jour
      const pipe = sharp(input).rotate().resize({ width: w, withoutEnlargement: true });
      const stem = path.join(OUT, cat.name, `${name}-${w}`);
      await pipe.clone().avif({ quality: 52, effort: 4 }).toFile(`${stem}.avif`);
      await pipe.clone().webp({ quality: 74, effort: 5 }).toFile(`${stem}.webp`);
    }
    const lqip = await sharp(input).rotate().resize({ width: 20 }).blur(1.2).webp({ quality: 40 }).toBuffer();
    manifest[`${cat.name}/${name}`] = {
      dir: `/images/madriz/${cat.name}`,
      name,
      width,
      height,
      widths,
      placeholder: `data:image/webp;base64,${lqip.toString('base64')}`,
    };
    console.log(`✓ ${cat.name}/${name}  ${width}×${height}  → ${widths.join(', ')}`);
  }
}

await fs.mkdir(path.dirname(MANIFEST), { recursive: true });
await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`\nManifeste écrit : ${Object.keys(manifest).length} images`);
