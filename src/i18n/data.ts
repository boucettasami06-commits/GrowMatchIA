/**
 * Accès aux contenus selon la langue.
 * Le français (src/data/*.json) est la référence ; les traductions anglaises et
 * espagnoles (src/data/en, src/data/es) ne contiennent que les textes.
 */
import type { Lang } from './index';
import siteFr from '../data/site.json';
import siteEn from '../data/en/site.json';
import siteEs from '../data/es/site.json';
import storyFr from '../data/story.json';
import storyEn from '../data/en/story.json';
import storyEs from '../data/es/story.json';
import postsFr from '../data/posts.json';
import postsEn from '../data/en/posts.json';
import postsEs from '../data/es/posts.json';
import photosFr from '../data/photos.json';
import photosEn from '../data/en/photos.json';
import photosEs from '../data/es/photos.json';
import menuData from '../data/menu.json';
import imagesManifest from '../data/images.json';

type Site = typeof siteFr;
const siteTr = { en: siteEn, es: siteEs } as const;

export function getSite(lang: Lang): Site {
  if (lang === 'fr') return siteFr;
  const t = siteTr[lang];
  return {
    ...siteFr,
    baseline: t.baseline,
    signature: t.signature,
    intro: t.intro,
    defaultDescription: t.defaultDescription,
    contact: { ...siteFr.contact, parking: t.contact.parking },
    reservation: { ...siteFr.reservation, note: t.reservation.note },
    hours: siteFr.hours.map((h, i) => ({ ...h, label: t.hours[i]?.label ?? h.label })),
    hoursNote: t.hoursNote,
    menuPdf: { ...siteFr.menuPdf, label: t.menuPdf.label, sizeLabel: t.menuPdf.sizeLabel },
    servesCuisine: t.servesCuisine,
  };
}

type Story = typeof storyFr;
export const getStory = (lang: Lang): Story => ({ fr: storyFr, en: storyEn, es: storyEs })[lang] as Story;

type Posts = typeof postsFr.posts;
export const getPosts = (lang: Lang): Posts => ({ fr: postsFr, en: postsEn, es: postsEs })[lang].posts as Posts;

type PhotoMeta = { alt: string; caption: string; gallery: string | null };
const photosBase = photosFr as unknown as Record<string, PhotoMeta>;
const photosTr = { en: photosEn, es: photosEs } as unknown as Record<'en' | 'es', Record<string, { alt: string; caption: string }>>;

/**
 * Photos déposées par le restaurant dans photos-originals/galerie-<catégorie>/ :
 * elles apparaissent toutes seules dans la galerie (et la terrasse dans les
 * carrousels de la terrasse). Légende tirée du nom de fichier, sauf si une
 * entrée existe dans photos.json.
 */
const AUTO = /^galerie-(cuisine|salle|terrasse|vins|crans-montana)\//;
const autoKeys = Object.keys(imagesManifest).filter((k) => AUTO.test(k) && !photosBase[k]).sort().reverse();
function autoMeta(key: string): PhotoMeta | null {
  const m = key.match(AUTO);
  if (!m) return null;
  const n = key.split('/').pop()!.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
  const caption = n.charAt(0).toUpperCase() + n.slice(1);
  return { alt: caption, caption, gallery: m[1] };
}
/** Photos ajoutées par le restaurant pour une catégorie (les plus récentes d'abord par nom) */
export const addedPhotos = (cat: string) => autoKeys.filter((k) => k.startsWith(`galerie-${cat}/`));

export function getPhoto(key: string, lang: Lang): PhotoMeta {
  const b = photosBase[key] ?? autoMeta(key) ?? { alt: '', caption: '', gallery: null };
  if (lang === 'fr') return b;
  const t = photosTr[lang][key];
  return t ? { ...b, alt: t.alt, caption: t.caption } : b;
}
export const galleryKeys = () => [...autoKeys, ...Object.keys(photosBase).filter((k) => !k.startsWith('_') && photosBase[k].gallery)];

/** Carte : intitulé principal et sous-titre selon la langue */
type Item = (typeof menuData.sections)[number]['items'][number] & { es?: string; noteEn?: string; noteEs?: string };
export function getMenu(lang: Lang) {
  const m = menuData as typeof menuData & Record<string, any>;
  const sfx = lang === 'en' ? 'En' : lang === 'es' ? 'Es' : '';
  return {
    title: sfx ? m[`title${sfx}`] : m.title,
    currency: m.currency,
    allergens: (sfx ? m[`allergens${sfx}`] : m.allergens) as Record<string, string>,
    origins: (sfx ? m[`origins${sfx}`] : m.origins) as string[],
    footnote: (sfx ? m[`footnote${sfx}`] : m.footnote) as string,
    sections: m.sections.map((s: any) => ({
      id: s.id as string,
      title: (lang === 'fr' ? s.title : lang === 'en' ? s.titleEn : s.titleEs) as string,
      // sous-titre : en français l'anglais de la carte officielle ; sinon l'intitulé original français
      subtitle: (lang === 'fr' ? s.titleEn : s.title) as string,
      subtitleLang: lang === 'fr' ? 'en' : 'fr',
      items: s.items.map((it: Item) => ({
        name: lang === 'fr' ? it.name : lang === 'en' ? it.en : it.es ?? it.name,
        sub: lang === 'en' ? it.name : lang === 'es' ? it.name : it.en,
        subLang: lang === 'fr' ? 'en' : 'fr',
        price: it.price,
        allergens: it.allergens,
        note: lang === 'fr' ? it.note : lang === 'en' ? it.noteEn ?? it.note : it.noteEs ?? it.note,
      })),
    })),
  };
}
