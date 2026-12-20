/**
 * Langues du site. Le français reste à la racine (URL historiques conservées),
 * l'anglais sous /en/ et l'espagnol sous /es/.
 */
export const LANGS = ['fr', 'en', 'es'] as const;
export type Lang = (typeof LANGS)[number];

export const LOCALE: Record<Lang, string> = { fr: 'fr-CH', en: 'en-GB', es: 'es-ES' };
export const OG_LOCALE: Record<Lang, string> = { fr: 'fr_CH', en: 'en_GB', es: 'es_ES' };
export const LANG_NAME: Record<Lang, string> = { fr: 'Français', en: 'English', es: 'Español' };

/** Langue déduite de l'URL : /en/… → en, /es/… → es, sinon fr */
export function getLang(url: URL | string): Lang {
  const p = typeof url === 'string' ? url : url.pathname;
  const seg = p.split('/')[1];
  return seg === 'en' || seg === 'es' ? seg : 'fr';
}

/** Correspondance des pages entre les langues */
export const ROUTES = {
  home: { fr: '/', en: '/en/', es: '/es/' },
  about: { fr: '/about-us/', en: '/en/about-us/', es: '/es/sobre-nosotros/' },
  eva: { fr: '/eva-morella/', en: '/en/eva-morella/', es: '/es/eva-morella/' },
  restaurant: { fr: '/restaurant-crans-montana/', en: '/en/restaurant-crans-montana/', es: '/es/restaurante-crans-montana/' },
  menu: { fr: '/menu/', en: '/en/menu/', es: '/es/carta/' },
  gallery: { fr: '/galerie/', en: '/en/gallery/', es: '/es/galeria/' },
  press: { fr: '/blog/', en: '/en/press/', es: '/es/prensa/' },
  contact: { fr: '/contact/', en: '/en/contact/', es: '/es/contacto/' },
  giftcard: { fr: '/carte-cadeau/', en: '/en/gift-card/', es: '/es/tarjeta-regalo/' },
} satisfies Record<string, Record<Lang, string>>;
export type RouteKey = keyof typeof ROUTES;

export const r = (key: RouteKey, lang: Lang) => ROUTES[key][lang];
export const postPath = (slug: string, lang: Lang) => (lang === 'fr' ? `/${slug}/` : `/${lang}/${slug}/`);

/** Versions de la page courante dans chaque langue (null si inconnue, ex. 404) */
export function alternates(pathname: string): Record<Lang, string> | null {
  const p = pathname.endsWith('/') ? pathname : `${pathname}/`;
  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    if (LANGS.some((l) => ROUTES[key][l] === p)) return ROUTES[key];
  }
  const m = p.match(/^\/(?:(?:en|es)\/)?(post-\d+)\/$/);
  if (m) return { fr: postPath(m[1], 'fr'), en: postPath(m[1], 'en'), es: postPath(m[1], 'es') };
  return null;
}

/** Page courante = rubrique de navigation ? (les articles relèvent de « Presse ») */
export function isSection(pathname: string, key: RouteKey): boolean {
  const alt = alternates(pathname);
  if (!alt) return false;
  if (alt === ROUTES[key]) return true;
  if (key === 'about' && alt === ROUTES.eva) return true;
  return key === 'press' && /post-\d+\/$/.test(pathname);
}

export const fmtDate = (d: string, lang: Lang) =>
  new Intl.DateTimeFormat(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d));
