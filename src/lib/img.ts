import manifest from '../data/images.json';
import { getPhoto, galleryKeys as gk } from '../i18n/data';
import type { Lang } from '../i18n';

type Entry = { dir: string; name: string; width: number; height: number; widths: number[]; placeholder: string };
const m = manifest as Record<string, Entry>;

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
/** Texte alternatif, légende et catégorie de galerie, dans la langue demandée */
export const meta = (key: string, lang: Lang = 'fr') => getPhoto(key, lang);
export const entry = (key: string) => m[key];
export const galleryKeys = gk;
