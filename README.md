# Madriz Bistro — site officiel

Site vitrine de **Madriz Bistro**, Route des Sommets de Crans 5, 3963 Crans-Montana.
Site statique généré avec [Astro](https://astro.build) : pages HTML pré-rendues, très rapides, sans base de données. Il s'héberge sur n'importe quel hébergeur statique (Netlify, Vercel, Cloudflare Pages, Infomaniak…).

---

## Démarrer

```bash
npm install          # une seule fois
npm run dev          # serveur de développement → http://localhost:4321
npm run build        # génère le site final dans dist/
npm run preview      # sert dist/ en local pour vérifier le build
npm run images       # (ré)optimise les photos de photos-originals/
```

Node.js 20 ou plus récent est requis.

---

## Pages et URL

Les URL de l'ancien site WordPress sont **toutes conservées** (référencement, liens partagés, fiche Google) :

Le site existe en **trois langues** : le français reste à la racine (adresses historiques inchangées), l'anglais est sous `/en/`, l'espagnol sous `/es/`.

| Page | Français (historique) | English | Español | Vue |
|---|---|---|---|---|
| Accueil | `/` | `/en/` | `/es/` | `src/views/Home.astro` |
| Notre histoire (maison, chef, Eva) | `/about-us/` | `/en/about-us/` | `/es/sobre-nosotros/` | `src/views/About.astro` |
| Portrait d’Eva Morella (nouvelle page) | `/eva-morella/` | `/en/eva-morella/` | `/es/eva-morella/` | `src/views/Eva.astro` |
| Le restaurant | `/restaurant-crans-montana/` | `/en/restaurant-crans-montana/` | `/es/restaurante-crans-montana/` | `src/views/Restaurant.astro` |
| La carte + PDF | `/menu/` | `/en/menu/` | `/es/carta/` | `src/views/Menu.astro` |
| Galerie (nouvelle page) | `/galerie/` | `/en/gallery/` | `/es/galeria/` | `src/views/Gallery.astro` |
| Presse & actualités | `/blog/` | `/en/press/` | `/es/prensa/` | `src/views/Press.astro` |
| Articles (anciennes URL WordPress) | `/post-1/` … `/post-3/` | `/en/post-1/` … | `/es/post-1/` … | `src/views/Post.astro` |
| Contact, horaires, plan | `/contact/` | `/en/contact/` | `/es/contacto/` | `src/views/Contact.astro` |
| Back-office (Decap CMS) | `/admin/` | | | `public/admin/` |

Les fichiers de `src/pages/` ne font que choisir l'adresse : chacun affiche une *vue* de `src/views/`, qui détecte la langue depuis l'URL. Chaque page déclare ses équivalents dans les autres langues (`hreflang`, `x-default` = français) et le sélecteur **FR · EN · ES** (en-tête, menu mobile, pied de page) mène directement à la même page dans l'autre langue.

Le plan du site (`/sitemap-index.xml`) et `robots.txt` sont générés automatiquement.

---

## Modifier le contenu

Tout le contenu éditable est dans **`src/data/`**, au format JSON. Deux façons de le modifier.

### 1. Sans coder : le back-office `/admin/`

Le site embarque [Decap CMS](https://decapcms.org) : une interface en français où l'on modifie les textes, horaires, la carte et les actualités. Chaque enregistrement crée un commit Git, et l'hébergeur reconstruit le site automatiquement (1 à 2 minutes).

| Rubrique du back-office | Ce qu'on y modifie | Fichier |
|---|---|---|
| Réglages → Coordonnées, horaires & réseaux | téléphone, e-mail, adresse, horaires, note de réservation, réseaux sociaux, PDF de la carte | `src/data/site.json` |
| Réglages → La carte | sections, plats, descriptions, prix, allergènes, notes | `src/data/menu.json` |
| Textes → Maison, chef, Eva | textes de présentation, parcours du chef, citations, régions viticoles | `src/data/story.json` |
| Actualités & presse | articles de la page Presse | `src/data/posts.json` |
| 🇬🇧 / 🇪🇸 English, Español (dans chaque rubrique) | traductions des textes du site, de la présentation et des articles | `src/data/en/*.json`, `src/data/es/*.json` |

La carte est traduite **dans le même fichier** (`menu.json`) : pour chaque plat, `en` (traduction anglaise de la carte officielle), `es` (espagnol), et `noteEn` / `noteEs` pour les mentions. Les prix et allergènes ne sont saisis qu'une fois.

**Mise en service** (une fois, par la personne qui gère l'hébergement) :

- **Netlify** : activer *Identity* puis *Git Gateway* dans les réglages du site, inviter les utilisateurs (e-mail). C'est la configuration par défaut (`backend: git-gateway` dans `public/admin/config.yml`).
- **Autre hébergeur** : remplacer le bloc `backend` de `public/admin/config.yml` par le backend GitHub (`name: github`, `repo: compte/depot`) et configurer une application OAuth, voir la [documentation Decap](https://decapcms.org/docs/backends-overview/).
- **En local** : lancer `npx decap-server` dans un terminal, `npm run dev` dans un autre, puis ouvrir `http://localhost:4321/admin/`. Les modifications sont écrites directement dans les fichiers.

### 2. En éditant les fichiers

Ouvrir le fichier JSON, modifier le texte entre guillemets, enregistrer, puis `npm run build`. Quelques repères :

- **Horaires** : `site.json` → `hours` (une ligne par groupe de jours ; `"closed": true` pour un jour de fermeture). Les horaires alimentent aussi les données structurées Google (`openingHoursSpecification`) : un seul endroit à tenir à jour.
- **Nouvelle carte** : mettre à jour `menu.json` (`season`, sections, plats), déposer le nouveau PDF dans `public/documents/` et changer `menuPdf` dans `site.json`.
- **Traductions** : `src/data/en/` et `src/data/es/` ne contiennent que des textes ; coordonnées, heures, prix, liens et photos restent dans les fichiers français et valent pour les trois langues. Les textes de l'interface (menus, boutons, titres de sections) sont dans `src/i18n/ui.ts` et dans l'objet `T` en tête de chaque vue. Les textes alternatifs des photos sont traduits dans `src/data/en/photos.json` et `src/data/es/photos.json`.
- **Ajouter un article** : l'ajouter dans `posts.json` *et* dans ses deux traductions, avec le même `slug`.
- **Parcours du chef** : `story.json` → `chef.timeline`. Chaque étape a un champ `publish` : seules celles à `true` s'affichent. L'étape *Luis Irízar Eskola* est en `false` tant que la formation n'est pas confirmée par une source (voir plus bas).

---

## Photos

### Organisation

```
photos-originals/<catégorie>/<nom>.jpg|png|webp   ← fichiers sources (meilleure qualité disponible)
public/images/madriz/<catégorie>/<nom>-<largeur>.avif|.webp   ← versions générées (ne pas éditer)
src/data/images.json   ← manifeste généré : tailles, ratio, aperçu flou
src/data/photos.json   ← textes alternatifs (accessibilité), légendes, présence en galerie
```

Catégories : `chef-jhonny`, `eva-morella`, `restaurant-interieur`, `restaurant-exterieur`, `gastronomie`, `vins-et-champagnes`, `crans-montana`, `identite`.

La provenance et le statut des droits de **chaque** photo sont documentés dans **[`PHOTO_SOURCES.md`](PHOTO_SOURCES.md)**. Toutes les photos du site proviennent des médias publiés par Madriz Bistro sur son propre site ; aucune image de banque d'images, d'un autre établissement ou générée par IA n'est utilisée.

### Ajouter ou remplacer une photo

1. Déposer le fichier original (le plus grand possible, idéalement 2400 px de large ou plus) dans `photos-originals/<catégorie>/`, avec un nom en minuscules et tirets, par ex. `chef-jhonny/jhonny-setjo-cuisine.jpg`.
   Pour **remplacer** une photo existante, garder exactement le même nom de fichier : elle sera mise à jour partout.
2. Lancer `npm run images`. Le script génère les formats AVIF et WebP en plusieurs largeurs (480 à 2200 px) et met à jour le manifeste. Il ne retraite que les fichiers nouveaux ou modifiés.
3. Ajouter une entrée dans `src/data/photos.json` avec la clé `catégorie/nom` (sans extension) :
   ```json
   "chef-jhonny/jhonny-setjo-cuisine": {
     "alt": "Le chef Jhonny Setjo dressant une assiette en cuisine",
     "caption": "En cuisine",
     "gallery": "cuisine"
   }
   ```
   `gallery` vaut `cuisine`, `salle`, `terrasse`, `vins`, `crans-montana` ou `null` (absent de la galerie).
4. Pour l'utiliser dans une page : `<Img src="chef-jhonny/jhonny-setjo-cuisine" alt="…" sizes="50vw" />`.
5. Compléter `PHOTO_SOURCES.md` (source, auteur, statut des droits).

Les images sont servies en AVIF (WebP en repli), en `srcset` responsive, chargées à la demande (*lazy loading*) sauf l'image du hero, avec un aperçu flou pendant le chargement.

---

## Réservation

Le restaurant ne dispose pas de module de réservation en ligne ; le site n'en simule pas. Tous les boutons « Réserver » ouvrent un panneau qui propose les **canaux réels** : WhatsApp, appel téléphonique et e-mail (coordonnées lues dans `site.json`).
Si un système de réservation (TheFork, Zenchef, SevenRooms…) est mis en place, il suffit d'ajouter son lien dans `src/components/ReserveDialog.astro` et dans `site.json`.

---

## Architecture technique

```
src/
  layouts/Base.astro        squelette HTML, SEO (title, meta, Open Graph, canonical), JSON-LD Restaurant
  components/               Header, Footer, Img (picture AVIF/WebP), Hours, ReserveDialog, Lightbox, PageHero, Monogram (logo SVG), Icon
  pages/                    adresses (FR à la racine, en/, es/) — chaque fichier affiche une vue
  views/                    les pages elles-mêmes, communes aux trois langues
  i18n/                     langues : routes localisées, hreflang, textes d'interface (ui.ts), fusion des traductions (data.ts)
  data/                     contenu éditable (JSON) ; data/en et data/es : traductions
  lib/img.ts                accès au manifeste d'images
  scripts/main.js           interactions (JS natif, sans dépendance)
  styles/global.css         variables (couleurs, typo, espacements), base, composants
  styles/sections.css       mises en page des sections
public/
  fonts/                    Cormorant Garamond + Jost, auto-hébergées (aucun appel à Google Fonts)
  images/madriz/            images optimisées (générées)
  video/                    vidéo d’ambiance (H.264, 720p, sans son, 2,2 Mo)
  documents/                PDF de la carte
  admin/                    back-office Decap CMS
scripts/optimize-images.mjs pipeline d'images (sharp)
photos-originals/           photos sources
```

**Direction artistique** — palette bordeaux `#5a1820`, noyer `#4b3322`, charbon `#120f0d`, crème `#efe6d6`, laiton `#b38f5a` (variables dans `global.css`, `:root`). Typographies : Cormorant Garamond (titres) et Jost (texte). Motif *kawung* en filigrane, clin d'œil aux origines balinaises du chef ; œillet madrilène issu du logo.

**Animations** — révélation des titres mot par mot, rideau sur les images, parallaxe légère, header qui s'assombrit au défilement, menu mobile plein écran, carrousel, lightbox. Tout est en CSS/JS natif, piloté par `IntersectionObserver` et `requestAnimationFrame`, et **désactivé automatiquement** si le visiteur a demandé la réduction des animations dans son système.

**SEO** — un `<h1>` par page, hiérarchie H2/H3, `title` et `description` propres à chaque page, Open Graph / Twitter, URL canoniques, `hreflang` FR/EN/ES + `x-default`, `og:locale`, sitemap, données structurées `Restaurant` (adresse, horaires, téléphone, menu, réseaux), `Menu`, `Person` (chef) et `BlogPosting`.

**Accessibilité** — contrastes AA, navigation au clavier, lien d'évitement, focus visibles, `aria` sur les composants interactifs, textes alternatifs descriptifs, `<dialog>` natif, `inert` sur le menu fermé.

**Performance** — HTML statique, aucun framework JS côté client (≈ 12 Ko de JS non compressé), polices préchargées en WOFF2, images AVIF responsive, vidéo et carte Google chargées seulement à l'affichage ou au clic.

---

## Déploiement

Commande de build `npm run build`, dossier publié `dist/`.
Sur Netlify / Vercel / Cloudflare Pages : connecter le dépôt Git, ces réglages sont détectés automatiquement.
Le domaine est déclaré dans `astro.config.mjs` (`site`) et `src/data/site.json` (`url`).

---

## Gérer les photos soi-même (Pages CMS)

Les photos se gèrent sans code depuis **Pages CMS** (https://app.pagescms.org), relié au dépôt GitHub (`.pages.yml`, rubrique « Media » = dossier `photos-originals/`). Mode d’emploi illustré : `/admin/` sur le site.

- **Ajouter à la galerie** : déposer la photo dans `photos-originals/galerie-<catégorie>/` (`terrasse`, `cuisine`, `salle`, `vins`, `crans-montana`). Elle apparaît automatiquement dans la galerie ; celles de `galerie-terrasse` s’ajoutent aussi aux carrousels de la terrasse (page Le restaurant, actualité « deuxième terrasse »). Légende = nom du fichier (ou entrée dans `photos.json` pour une légende traduite).
- **Remplacer une photo** : envoyer un fichier portant exactement le même nom dans le même dossier (l’extension peut changer ; en cas de doublon, le fichier nouveau est retenu).
- **Préparation automatique** : `npm run build` lance `scripts/optimize-images.mjs` avant Astro. Une image n’est réencodée que si son contenu a changé (empreinte SHA-1 stockée dans `src/data/images.json`).
- **Prérequis pour la mise à jour automatique** : le projet Vercel doit être connecté au dépôt GitHub (Settings → Git → dépôt `GrowMatchIA`), branche de production `madriz-site`.
- L’ancien back-office Decap (`public/admin/config.yml`) n’est plus utilisé : son backend Git Gateway nécessite Netlify.

## Points à confirmer par le restaurant

Ces éléments n'ont pas pu être vérifiés par une source publique et ont été **laissés de côté ou signalés** plutôt qu'inventés :

1. **Formation à la Luis Irízar Eskola** (Saint-Sébastien) : mentionnée dans le brief, mais aucune source publique trouvée. Étape présente dans `story.json` avec `"publish": false` ; passer à `true` une fois confirmée.
2. **Intitulés exacts et dates** des postes chez DiverXO, StreetXO et au Four Seasons Madrid : le site reprend uniquement les formulations des sources (que.es 2021, Gastroeconomy 2015, Gault&Millau 2024). Seules les dates sourcées sont affichées : ouverture de Makan Panasian Food en janvier 2023 (information donnée par le restaurant) et de Madriz en août 2024 (Gault&Millau). Les descriptions des restaurants du parcours (`about` dans `story.json`) sont tirées de sources publiques listées dans `aboutSources`.
3. **Horaires** : ceux de l'ancien site (lundi-mardi soir, mercredi fermé, jeudi-dimanche midi et soir). À ajuster selon la saison.
4. **Droits photo** : voir les lignes « À confirmer » de `PHOTO_SOURCES.md` (photographes à créditer, images retouchées, aquarelles).
5. **Allergènes** : trois mentions étaient annotées « à vérifier » dans le PDF officiel de la carte ; elles ont été omises du site en attendant confirmation.
6. **Traductions** : les textes anglais et espagnols ont été rédigés à partir des textes français validés ; à faire relire par l'équipe (Eva et Jhonny sont hispanophones). Les citations de presse traduites sont signalées comme telles. Le PDF de la carte reste en français et en anglais.
7. **Portrait d’Eva** : dates et intitulés du parcours (cave à Sant Celoni 2002–2008, Bollinger 2010–2015, Best Beverage à partir de 2015) repris de son profil LinkedIn public ; à faire relire par Eva. La mention « épouse du chef » vient du restaurant.
8. **Lien téléphone de l'ancien site** : il appelait `+41 77 22 69 98 65` (un chiffre en trop). Le nouveau site utilise `+41 77 269 98 65`.
9. **Chef exécutif de DiverXO et trois étoiles Michelin** : information donnée par le restaurant (décembre 2026), sans source publique trouvée. Formulée avec exactitude : les étoiles Michelin sont attribuées au restaurant DiverXO (chef-propriétaire Dabiz Muñoz) ; le site dit que Jhonny Setjo en était chef exécutif et faisait partie de l'équipe qui l'a porté jusqu'aux trois étoiles. Champs concernés : `chef.highlights` et l'étape DiverXO de `chef.timeline`.
10. **Carte cadeau** : pas de paiement en ligne. La page `/carte-cadeau/` envoie la demande par WhatsApp ou e-mail ; le restaurant recontacte le client pour le règlement. Montants proposés (50, 100, 150, 200 CHF ou libre), durée de validité et conditions à confirmer. Le modèle imprimable (A6 recto-verso) est dans `print/` (volontairement hors du site public) : `node print/build-pdf.cjs` régénère `print/carte-cadeau-madriz-a6.pdf`.
11. **Avis Google** : le site affiche des liens vers la fiche Google, sans note ni avis inventés. Pour afficher de vrais avis, les ajouter dans `src/data/reviews.json` (`items` : `author`, `rating`, `text`, `date`) à partir de la fiche Google.
10. **Positionnement « fusion panasiatique »** : demandé par le restaurant (décembre 2026) ; il remplace l'ancien « entre Méditerranée et Asie ».
