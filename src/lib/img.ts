import manifest from '../data/images.json';
import photos from '../data/photos.json';

type Entry = { dir: string; name: string; width: number; height: number; widths: number[]; placeholder: string };
const m = manifest as Record<string, Entry>;
const p = photos as Record<string, { alt: string; caption: string; gallery: string | null }>;

/** URL d'une déclinaison WebP proche de la largeur demandée */
export function imgUrl(key: string, target = 1600): string {
  const e = m[key];
  if (!e) throw new Error(`Image introuvable : ${key}`);
  const w = e.widths.find((x) => x >= target) ?? e.widths[e.widths.length - 1];
  return `${e.dir}/${e.name}-${w}.webp`;
}
export function srcset(key: string, ext: 'avif' | 'webp') {
  const e = m[key];
  return e.widths.map((w) => `${e.dir}/${e.name}-${w}.${ext} ${w}w`).join(', ');
}
export const meta = (key: string) => p[key] ?? { alt: '', caption: '', gallery: null };
export const entry = (key: string) => m[key];
export const galleryKeys = () => Object.keys(p).filter((k) => p[k].gallery);
