/**
 * Pipeline d'images Madriz
 * ------------------------------------------------------------
 * Source  : photos-originals/<catégorie>/<nom>.(jpg|png|webp)
 * Sortie  : public/images/madriz/<catégorie>/<nom>-<largeur>.(avif|webp)
 * Manifeste : src/data/images.json (dimensions, largeurs, placeholder flou)
 *
 * Lancé automatiquement à chaque mise en ligne (`npm run build`).
 * Pour ajouter / remplacer une photo : déposer l'original dans le bon
 * sous-dossier de photos-originals/ (même nom de fichier pour remplacer).
 * Les dossiers galerie-<catégorie>/ s'affichent tout seuls dans la galerie.
 * Cache : une image n'est réencodée que si son contenu a changé (empreinte SHA-1).
 */
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'photos-originals');
const OUT = path.join(ROOT, 'public/images/madriz');
const MANIFEST = path.join(ROOT, 'src/data/images.json');
const WIDTHS = [480, 800, 1200, 1600, 2200];
const EXT = /\.(jpe?g|png|webp)$/i;

const previous = await fs.readFile(MANIFEST, 'utf8').then(JSON.parse).catch(() => ({}));
const manifest = {};
const sha1 = async (f) => crypto.createHash('sha1').update(await fs.readFile(f)).digest('hex');
const exists = (f) => fs.stat(f).then(() => true, () => false);
const cats = (await fs.readdir(SRC, { withFileTypes: true })).filter((d) => d.isDirectory());

for (const cat of cats) {
  const dir = path.join(SRC, cat.name);
  await fs.mkdir(path.join(OUT, cat.name), { recursive: true });
  // Regroupe par nom (sans extension) : si une photo a été remplacée par un
  // fichier d'un autre format, on garde celle qui est nouvelle (empreinte inconnue).
  const files = (await fs.readdir(dir)).filter((f) => EXT.test(f) && !f.startsWith('.')).sort();
  const byName = new Map();
  for (const f of files) {
    const n = f.replace(EXT, '');
    byName.set(n, [...(byName.get(n) ?? []), f]);
  }
  for (const [name, candidates] of byName) {
    let file = candidates[0];
    let hash = await sha1(path.join(dir, file));
    if (candidates.length > 1) {
      const known = previous[`${cat.name}/${name}`]?.hash;
      for (const c of candidates) {
        const h = await sha1(path.join(dir, c));
        if (h !== known) { file = c; hash = h; }
      }
      console.warn(`! ${cat.name}/${name} : plusieurs fichiers (${candidates.join(', ')}) — utilisé : ${file}`);
    }
    const input = path.join(dir, file);
    const prev = previous[`${cat.name}/${name}`];
    if (prev && prev.hash === hash) {
      const ok = (await Promise.all(prev.widths.flatMap((w) => [`${name}-${w}.webp`, `${name}-${w}.avif`].map((f) => exists(path.join(OUT, cat.name, f)))))).every(Boolean);
      if (ok) { manifest[`${cat.name}/${name}`] = prev; continue; }
    }
    const base = sharp(input).rotate(); // respecte l'orientation EXIF
    const { width, height } = await base.metadata().then(async (m) => {
      // dimensions après rotation EXIF
      const buf = await sharp(input).rotate().toBuffer({ resolveWithObject: true });
      return { width: buf.info.width, height: buf.info.height };
    });
    const widths = WIDTHS.filter((w) => w < width);
    if (!widths.length || width - widths[widths.length - 1] > 200) widths.push(width);
    for (const w of widths) {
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
      hash,
      placeholder: `data:image/webp;base64,${lqip.toString('base64')}`,
    };
    console.log(`✓ ${cat.name}/${name}  ${width}×${height}  → ${widths.join(', ')}`);
  }
}

await fs.mkdir(path.dirname(MANIFEST), { recursive: true });
await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`\nManifeste écrit : ${Object.keys(manifest).length} images`);
