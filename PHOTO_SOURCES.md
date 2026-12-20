# PHOTO_SOURCES — Photothèque Madriz Bistro

Inventaire de **toutes les images utilisées sur le site**, avec leur provenance et le statut des droits.
Dernière mise à jour : 20 décembre 2026.

## Principes appliqués

- **100 % des images du site proviennent de Madriz** : médiathèque publique du site officiel `restaurantmadriz.com` (WordPress, 78 fichiers inventoriés via l’API publique `wp-json/wp/v2/media`), plans fixes extraits des vidéos publiées par le restaurant, et illustrations de sa propre identité (carte d’hiver 2026-27).
- **Aucune image de banque d’images, aucune image générée et aucune photo d’un autre établissement** n’est utilisée ni présentée comme étant Madriz.
- Les photos de presse (Gault&Millau) visibles sur l’ancien blog **ne sont pas réutilisées** : elles appartiennent au média / photographe.
- Fichiers originaux : `photos-originals/<catégorie>/` (non publiés). Versions web optimisées (AVIF + WebP, 480 → 2200 px) : `public/images/madriz/<catégorie>/`. Régénération : `npm run images`.

## Statuts des droits

| Statut | Signification |
|---|---|
| **Autorisé — à confirmer par écrit** | Image publiée par Madriz sur son propre site officiel ; usage par Madriz présumé autorisé. Faire confirmer l’auteur (photographe) et l’absence de restriction. |
| **À confirmer** | Provenance Madriz, mais auteur ou nature (retouche, illustration) à vérifier avant mise en ligne définitive. |
| **Fournie par le client — crédit à confirmer** | Image transmise directement par le client (20 décembre 2026) pour publication. Usage demandé par le client ; nom du photographe à obtenir pour le crédit, et accord du photographe à confirmer s’il ne s’agit pas d’une photo de l’équipe. |


## Chef Jhonny Setjo — `/chef-jhonny/`

| Fichier (web) | Source et URL d’origine | Auteur / compte | Sujet | Utilisation | Statut des droits |
|---|---|---|---|---|---|
| `jhonny-setjo-portrait-{480,800,1200}.avif/.webp` (1320×1457) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/05/jhonny-setjo-chef-madriz.jpg | Madriz Bistro (photographe non crédité) | Portrait studio du chef, fond noir | Accueil §02, Notre histoire (portrait principal) | **Autorisé — à confirmer par écrit** |
| `jhonny-setjo-piece-maturee-{480,800,1200}.avif/.webp` (1320×871) | Fournie par le client (fichier IMG_7238) | Photographe non crédité | Le chef tenant une grande pièce de viande maturée, fond boiseries sombres (lieu non identifié — non présenté comme Madriz) | Notre histoire, « Le chef en images » (couverture de la vidéo Instagram) | **Fournie par le client — crédit à confirmer** |
| `jhonny-setjo-thon-rouge-madriz-{480,706}.avif/.webp` (706×1690) | Fournie par le client (IMG_7235) : capture d’une story Instagram @jhonnysetjo localisée « Madriz Bistro ». Recadrée pour retirer l’interface Instagram, le texte incrusté et les autocollants | @jhonnysetjo | Le chef présente une longe de thon dans la salle de Madriz (décor reconnaissable : poutres, vases bleus, tournesols, tomettes) | Notre histoire, « Le chef en images » ; Galerie (cuisine) | **Fournie par le client — crédit à confirmer**. Résolution limitée (capture d’écran) : remplacer par l’original si disponible |
| `jhonny-setjo-streetxo-londres-{480,800,1200}.avif/.webp` (1320×1161) | Fournie par le client (IMG_7240) : capture d’une publication Instagram @jhonnysetjo localisée « Streetxo London ». Recadrée pour retirer l’en-tête Instagram | Photographe non crédité (photo professionnelle) | Le chef en service dans la cuisine de StreetXO Londres, avec la brigade (personnes tierces visibles) | Notre histoire, « Le chef en images » — légende : « En cuisine chez StreetXO, à Londres » | **Fournie par le client — crédit à confirmer** ; vérifier aussi l’accord de StreetXO / des cuisiniers visibles |
| `jhonny-setjo-portrait-salle-{480,800,1200}.avif/.webp` (1320×1626) | Fournie par le client (IMG_7239) | Photographe non crédité | Le chef assis sur une banquette, veste brodée « Panthera », plantes et panthère sculptée — **autre établissement**, légendé simplement « Jhonny Setjo, portrait » (aucun poste ni lieu affirmé) | Notre histoire, « Le chef en images » | **Fournie par le client — crédit à confirmer** |
| `jhonny-setjo-bras-croises-{…}.avif/.webp` (452×679) | Fournie par le client (IMG_7245, décembre 2026) | Photographe non crédité | Portrait studio du chef, veste blanche brodée d’un autre établissement, bras croisés, fond noir — légendé simplement « Jhonny Setjo » (aucun poste ni lieu affirmé). Basse résolution : affichée en petit format | Accueil, section cuisine (à côté du texte sur la carte) | **Fournie par le client — crédit à confirmer** |

## Eva Morella — `/eva-morella/`

| Fichier (web) | Source et URL d’origine | Auteur / compte | Sujet | Utilisation | Statut des droits |
|---|---|---|---|---|---|
| `eva-morella-portrait-{480,800,1024}.avif/.webp` (1024×1024) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/11/eva-morella.png | Madriz Bistro (photographe non crédité) | Portrait d’Eva Morella (format selfie) | Accueil §06, Notre histoire §Eva | **À confirmer** — Selfie basse définition : un portrait professionnel est recommandé. |

## Restaurant — intérieur — `/restaurant-interieur/`

| Fichier (web) | Source et URL d’origine | Auteur / compte | Sujet | Utilisation | Statut des droits |
|---|---|---|---|---|---|
| `salle-soir-panoramique-{480,800,1200,1448}.avif/.webp` (1448×1086) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/10/restaurant-madriz-crans-montana-interior-5.png | Madriz Bistro (photographe non crédité) | Salle le soir, vue large | Hero accueil (desktop), héros Notre histoire, image de partage | **À confirmer** — Image visiblement retouchée (lumière du soir, ciel) à partir d’une vraie photo de la salle : confirmer la retouche et l’auteur. |
| `salle-soir-verticale-{480,800,1086}.avif/.webp` (1086×1448) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/10/madriz-restaurant-crans-montana-sala.png | Madriz Bistro (photographe non crédité) | Salle le soir, cadrage vertical | Hero accueil (mobile), Le restaurant | **À confirmer** — Même remarque : retouche probable de l’éclairage. |
| `salle-bar-poutres-{480,800,1200,1600,2000}.avif/.webp` (2000×1500) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-17.jpeg | Madriz Bistro (photographe non crédité) | Salle en journée : poutres, comptoir, sol en terre cuite | Accueil §05, héros Le restaurant | **Autorisé — à confirmer par écrit** |
| `salle-table-tournesols-{480,800,1200}.avif/.webp` (1320×1736) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/01/IMG_5829.jpg | Madriz Bistro (photographe non crédité) | Table dressée avec tournesols | Galerie, mosaïques | **Autorisé — à confirmer par écrit** |
| `banquette-oeillet-{480,800,1200}.avif/.webp` (1290×1302) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-2.webp | Madriz Bistro (photographe non crédité) | Banquette et œillet rouge | Accueil §01, Le restaurant | **Autorisé — à confirmer par écrit** |
| `table-bois-sculpte-{480,800,1200,1440}.avif/.webp` (1440×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-15-scaled.webp | Madriz Bistro (photographe non crédité) | Table au pied sculpté, banquettes en fourrure | Accueil §05, Le restaurant | **Autorisé — à confirmer par écrit** |
| `roses-table-video-{480,800,1080}.avif/.webp` (1080×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/05/clip-madriz-bistro-espaces.mov | Madriz Bistro (photographe non crédité) | Plan fixe extrait (t=16 s) : roses sur table | Le restaurant, Galerie | **Autorisé — à confirmer par écrit** |
| `salle-cuisine-ouverte-video-{480,800,1080}.avif/.webp` (1080×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/05/clip-madriz-bistro-espaces.mov | Madriz Bistro (photographe non crédité) | Plan fixe extrait (t=24 s) : salle et comptoir | Réserve (non affichée) | **Autorisé — à confirmer par écrit** |
| `oeillets-vase-video-{480,800,1080}.avif/.webp` (1080×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/01/clip-restaurant-madriz-crans-montana.mov | Madriz Bistro (photographe non crédité) | Plan fixe extrait (t=27 s) : œillets dans un vase noir | Accueil §05 et §07, Galerie | **Autorisé — à confirmer par écrit** |

## Restaurant — extérieur & terrasse — `/restaurant-exterieur/`

| Fichier (web) | Source et URL d’origine | Auteur / compte | Sujet | Utilisation | Statut des droits |
|---|---|---|---|---|---|
| `enseigne-madriz-bistro-{480,800,1200,1600,2200,4284}.avif/.webp` (4284×5712) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/01/restaurant-madriz-crans-montana.jpg | Madriz Bistro (photographe non crédité) | Enseigne en bois « Madriz Bistro » sur la façade | Accueil §01, Notre histoire, Galerie | **Autorisé — à confirmer par écrit** |
| `terrasse-ete-{480,800,1044}.avif/.webp` (1044×1864) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-14.webp | Madriz Bistro (photographe non crédité) | Terrasse face à l’étang Grenon | Accueil §05, Le restaurant, Actualité post-1 | **Autorisé — à confirmer par écrit** |
| `terrasse-hiver-{480,800,1200,1440}.avif/.webp` (1440×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/01/madriz-terraza.webp | Madriz Bistro (photographe non crédité) | Terrasse d’hiver, fourrures et plaids | Accueil §07, Le restaurant, Galerie | **Autorisé — à confirmer par écrit** |
| `jhonny-eva-terrasse-merci-{480,800,1200}.avif/.webp` (1300×1890) | Fournie par le client (IMG_7236) : capture d’une story du compte Instagram de Madriz (17 septembre 2025, à la une « Summer »). Recadrée pour retirer l’interface ; le message « Un grand merci… Jhonny & Eva » incrusté par Madriz est conservé et retranscrit dans le texte alternatif | Madriz Bistro | Eva Morella et Jhonny Setjo sur la terrasse, au-dessus des jardinières fleuries | Notre histoire (section « La maison »), Galerie (terrasse) | **Fournie par le client — crédit à confirmer**. Résolution limitée (capture d’écran) : remplacer par l’original si disponible |
| `terrasse-paniers-video-{480,800,1080}.avif/.webp` (1080×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/05/clip-madriz-bistro-espaces.mov | Madriz Bistro (photographe non crédité) | Plan fixe extrait (t=6,2 s) : terrasse ensoleillée | Le restaurant, Galerie | **Autorisé — à confirmer par écrit** |
| `terrasse-soir-video-{480,800,1080}.avif/.webp` (1080×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/01/clip-restaurant-madriz-crans-montana.mov | Madriz Bistro (photographe non crédité) | Plan fixe extrait (t=8,4 s) : terrasse à la tombée du jour, guirlandes et plaids | Le restaurant, Galerie | **Autorisé — à confirmer par écrit** |

## Gastronomie — `/gastronomie/`

| Fichier (web) | Source et URL d’origine | Auteur / compte | Sujet | Utilisation | Statut des droits |
|---|---|---|---|---|---|
| `jamon-iberico-bellota-{480,800,1200,1440}.avif/.webp` (1440×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-1.webp | Madriz Bistro (photographe non crédité) | Jamón ibérico de bellota | Accueil §04, Galerie | **Autorisé — à confirmer par écrit** |
| `paella-noire-calamars-{480,800,1200,1600,1920}.avif/.webp` (1920×1440) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-19-e1772735951431.webp | Madriz Bistro (photographe non crédité) | Paella noire, calamars | Accueil §04, Galerie | **Autorisé — à confirmer par écrit** |
| `cabillaud-fenouil-yuzu-palourdes-{480,800,1200,1440}.avif/.webp` (1440×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-23-scaled.webp | Madriz Bistro (photographe non crédité) | Cabillaud, fenouil, yuzu, palourdes (plat d’une carte précédente) | Accueil §04, Galerie | **Autorisé — à confirmer par écrit** |
| `salade-russe-{480,800,1080}.avif/.webp` (1080×1080) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-25.webp | Madriz Bistro (photographe non crédité) | Salade russe | Accueil §04, Galerie | **Autorisé — à confirmer par écrit** |
| `steak-tartare-{480,800,1200,1548}.avif/.webp` (1548×1548, cadre blanc d’origine recadré) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-27.webp | Madriz Bistro (photographe non crédité) | Steak tartare | Accueil §07, Galerie | **Autorisé — à confirmer par écrit** |
| `poulpe-grille-{480,800,1200,1600,1912}.avif/.webp` (1912×1536) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-28.webp | Madriz Bistro (photographe non crédité) | Poulpe grillé (identification visuelle) | Accueil §04, Galerie | **Autorisé — à confirmer par écrit** |
| `croquetas-ragout-boeuf-{480,800,1200,1600,1920}.avif/.webp` (1920×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-29.webp | Madriz Bistro (photographe non crédité) | Croquetas de ragoût de bœuf | Accueil §07, Galerie | **Autorisé — à confirmer par écrit** |
| `chipirones-encre-{480,800,1080}.avif/.webp` (1080×1080) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-32.webp | Madriz Bistro (photographe non crédité) | Chipirons à l’encre | Galerie | **Autorisé — à confirmer par écrit** |
| `paella-joue-de-boeuf-champignons-{480,800,1080}.avif/.webp` (1080×1080) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/05/madriz-bistro-36.png | Madriz Bistro (photographe non crédité) | Paella à la joue de bœuf et champignons | Accueil §04, héros La carte, post-3 | **Autorisé — à confirmer par écrit** |
| `cachopo-{480,800,1200,1600,1920}.avif/.webp` (1920×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/07/CACHOPO-madriz.webp | Madriz Bistro (photographe non crédité) | Cachopo maison (carte précédente) | Galerie | **Autorisé — à confirmer par écrit** |
| `croquetas-champignons-truffe-{480,800,1200,1600,1920}.avif/.webp` (1920×1080) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/03/croquetas-boletus-trufa-madriz-crans-montana.webp | Madriz Bistro (photographe non crédité) | Croquetas champignons & truffe | Accueil §04, La carte | **Autorisé — à confirmer par écrit** |
| `creation-assiette-noire-{480,800,1150}.avif/.webp` (1150×1536, marge blanche d’origine recadrée) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/06/3.jpg | Madriz Bistro (photographe non crédité) | Création du chef (plat non identifié) | Galerie | **Autorisé — à confirmer par écrit** |
| `creation-crabe-curry-{480,800,1200,1600,2048}.avif/.webp` (2048×1536) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/06/4.jpg | Madriz Bistro (photographe non crédité) | Crabe mou frit sur sauce jaune | Accueil §04, Galerie | **Autorisé — à confirmer par écrit** |
| `creation-mijote-cocotte-{480,800,1200,1600,2048}.avif/.webp` (2048×1536) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/06/5-e1781275267772.jpg | Madriz Bistro (photographe non crédité) | Plat mijoté et cocotte turquoise (non identifié) | Accueil §04, Galerie | **Autorisé — à confirmer par écrit** |
| `creation-assiette-pierre-{480,800,1200}.avif/.webp` (1320×1186) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/06/IMG_7926.jpg | Madriz Bistro (photographe non crédité) | Création du chef sur assiette en pierre | Galerie | **Autorisé — à confirmer par écrit** |
| `creation-salade-fleurs-{480,800,1200,1600}.avif/.webp` (1600×1600) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/06/Photoroom_20260612_161614.jpg | Madriz Bistro (photographe non crédité) | Salade aux fleurs comestibles | Accueil §04, Galerie | **Autorisé — à confirmer par écrit** |

## Vins & champagnes — `/vins-et-champagnes/`

| Fichier (web) | Source et URL d’origine | Auteur / compte | Sujet | Utilisation | Statut des droits |
|---|---|---|---|---|---|
| `vega-sicilia-unico-2009-service-{480,800,1024}.avif/.webp` (1024×1536) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/10/vega-sicilia-unico-madriz-crans-montana.png | Madriz Bistro (photographe non crédité) | Service d’un Vega Sicilia Único 2009 au comptoir | Accueil §06, Notre histoire, Galerie | **À confirmer** — Publiée en double sur le site (…/madriz-rataurant-crans-montana-wines.png) ; possible retouche. |

## Crans-Montana — `/crans-montana/`

| Fichier (web) | Source et URL d’origine | Auteur / compte | Sujet | Utilisation | Statut des droits |
|---|---|---|---|---|---|
| `etang-grenon-crans-montana-{480,800,1200}.avif/.webp` (1320×1306) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/04/madriz-bistro-12.webp | Madriz Bistro (photographe non crédité) | L’étang Grenon à l’heure bleue, lettres CRANS MONTANA | Accueil §08, Le restaurant, Contact, Galerie | **Autorisé — à confirmer par écrit** |
| `etang-grenon-alpes-video-{480,800,1080}.avif/.webp` (1080×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/05/clip-madriz-bistro-espaces.mov | Madriz Bistro (photographe non crédité) | Plan fixe extrait (t=4 s) : étang Grenon et Alpes | Galerie | **Autorisé — à confirmer par écrit** |
| `etang-grenon-crepuscule-video-{480,800,1080}.avif/.webp` (1080×1040) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/05/clip-madriz-bistro-espaces.mov | Madriz Bistro (photographe non crédité) | Plan fixe extrait (t=0,6 s), recadré sous le titre incrusté « Un paseo por Madriz » : étang Grenon au crépuscule, lettres lumineuses Crans Montana | Actualité « deuxième terrasse », Le restaurant (carrousel), Galerie | **Autorisé — à confirmer par écrit** |
| `terrasse-facade-paniers-video-{480,800,1080}.avif/.webp` (1080×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2025/05/clip-madriz-bistro-espaces.mov | Madriz Bistro (photographe non crédité) | Plan fixe extrait (t=9,8 s) : terrasse au soleil, façade, enseigne et paniers | Actualité « deuxième terrasse », Le restaurant (carrousel), Galerie | **Autorisé — à confirmer par écrit** |
| `terrasse-hiver-plaids-video-{480,800,1080}.avif/.webp` (1080×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/01/clip-restaurant-madriz-crans-montana.mov | Madriz Bistro (photographe non crédité) | Plan fixe extrait (t=5,8 s) : table de terrasse en hiver, peaux et plaids | Actualité « deuxième terrasse », Le restaurant (carrousel), Galerie | **Autorisé — à confirmer par écrit** |
| `terrasse-lanterne-neige-video-{480,800,1080}.avif/.webp` (1080×1920) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/01/clip-restaurant-madriz-crans-montana.mov | Madriz Bistro (photographe non crédité) | Plan fixe extrait (t=12,2 s) : lanterne allumée dans la neige, le soir | Actualité « deuxième terrasse », Le restaurant (carrousel), Galerie | **Autorisé — à confirmer par écrit** |
| `biniam-jhonny-eva-terrasse-{480,800,1200}.avif/.webp` (1320×2250) | Fournie par le client (IMG_7244, capture d’écran de téléphone, décembre 2026). Recadrée pour retirer les bandes noires ; métadonnées retirées | Photographe non crédité | Biniam, Jhonny Setjo et Eva Morella sur la terrasse de Madriz. Biniam est nommé à la demande du client, sans indication de poste (il ne travaille plus à Madriz de façon régulière, parfois en extra) | Galerie (carrousel + grille), Le restaurant (carrousel terrasse), Actualité « deuxième terrasse » — légende : « Biniam, Jhonny et Eva sur la terrasse » | **Fournie par le client — crédit à confirmer** ; faire confirmer l’accord de Biniam pour la publication de son image et de son prénom |
| `terrasse-vue-etang-grenon-{480,800,1200,1600,1932}.avif/.webp` (1932×1840) | Fournie par le client (IMG_3117, décembre 2026). Remise à l’endroit, recadrée pour retirer le présentoir de brochures flou au premier plan ; métadonnées (dont position GPS) retirées | Photographe non crédité | Table dressée sur la terrasse, vue sur l’étang Grenon et les Alpes | Galerie, Le restaurant (carrousel terrasse), Actualité « deuxième terrasse » — légende : « La vue sur l’étang Grenon depuis la terrasse » | **Fournie par le client — crédit à confirmer** |

## Identité visuelle (illustrations, motifs) — `/identite/`

| Fichier (web) | Source et URL d’origine | Auteur / compte | Sujet | Utilisation | Statut des droits |
|---|---|---|---|---|---|
| `aquarelle-madrid-metropolis-{480,800,1200,1600,2200,2481}.avif/.webp` (2481×1754) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/12/Madriz_Hiver_2026-27_A3_Aquarelle_Madrid_300ppp.pdf | Madriz Bistro (photographe non crédité) | Aquarelle de Madrid (édifice Metrópolis), page 1 de la carte d’hiver | Accueil §04 (diptyque Madrid / Bali), bas de La carte | **À confirmer** — Auteur de l’illustration à confirmer (illustration, jamais présentée comme photographie). |
| `aquarelle-bali-{480,800,1200,1491}.avif/.webp` (1491×1055) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/12/madriz-bali-acuarela.png | Madriz Bistro (photographe non crédité) | Aquarelle de Bali (rizières, volcan) | Accueil §04 (diptyque Madrid / Bali) | **À confirmer** — Auteur de l’illustration à confirmer (illustration, jamais présentée comme photographie). |
| `texture-motif-{480,686}.avif/.webp` (686×899) | Site officiel Madriz — https://restaurantmadriz.com/wp-content/uploads/2026/06/fondo-textura-madriz.jpg | Madriz Bistro (photographe non crédité) | Texture « kawung » de l’identité Madriz | Source du motif décoratif SVG redessiné (non affichée telle quelle) | **Autorisé — à confirmer par écrit** |

## Autres ressources graphiques

| Fichier | Source | Statut |
|---|---|---|
| `src/components/Monogram.astro` (logo vectoriel) | Vectorisé depuis le logo officiel `logo-MADRIZ-2.0-clavel.png` (site officiel, 2026/06) | Propriété Madriz |
| `public/images/madriz/identite/oeillet.webp` | Œillet détouré depuis le même logo officiel | Propriété Madriz |
| `public/favicon.svg`, `icon-*.png`, `og-madriz.jpg` | Générés à partir du monogramme et de la photo `salle-soir-panoramique` | Propriété Madriz |
| `public/video/madriz-espaces-720.mp4` | Extrait réencodé (28 s à partir de 5,6 s, 720p, sans son ; poster = première image) de `2025/05/clip-madriz-bistro-espaces.mov`, site officiel | Autorisé — à confirmer par écrit |
| `public/documents/madriz-carte-hiver-2026-27.pdf` | Version allégée (1,3 Mo au lieu de 42 Mo) de la carte officielle `2026/12/Madriz_Hiver_2026-27_A3_Aquarelle_Madrid_300ppp.pdf` | Propriété Madriz |

## Recherche iconographique : ce qui a été exploré

| Source | Résultat |
|---|---|
| Site officiel restaurantmadriz.com (pages + médiathèque complète) | ✅ Exploré intégralement : 78 fichiers (66 images dont logos et favicons, 5 vidéos, 7 PDF). 38 images retenues : 29 photos, 6 plans fixes extraits des vidéos, 2 illustrations, 1 motif. |
| Presse : Gault&Millau (14/09/2024, 08/02/2025, top 10), crans-montana.ch, que.es (2021), Te veo en Madrid, Gastroeconomy (2015) | ✅ Lus pour vérifier les faits biographiques. Photos non reprises (droits des médias). |
| Instagram @madrizbistro, @jhonnysetjo, @byevix | ⚠️ Non consultés : Instagram exige une connexion pour parcourir les comptes et ses conditions interdisent l’extraction automatisée. Aucune protection n’a été contournée. **Action : demander à Madriz l’export des originaux HD de ses meilleures publications.** |
| Banques d’images (Unsplash, Wikimedia Commons) | Non utilisées (accès refusé depuis l’environnement de travail, et choix assumé de n’utiliser que des images authentiques). |
| DiverXO / StreetXO / Four Seasons Madrid | Aucune photo reprise : ces images appartiennent à ces maisons ; à utiliser uniquement avec leur autorisation. |

## Images manquantes — à produire ou à fournir par Madriz

Les emplacements sont prêts : déposer le fichier dans `photos-originals/<catégorie>/` avec le **même nom** que l’image à remplacer, puis lancer `npm run images`.

1. **Chef en cuisine / au dressage** (`chef-jhonny/`) — 2 à 3 photos en situation (mains, dressage, passe), lumière naturelle chaude. Le portrait studio actuel est très bon mais seul.
2. **Portrait professionnel d’Eva Morella** (`eva-morella/eva-morella-portrait`) — remplace le selfie actuel ; idéalement en salle, verre ou bouteille en main.
3. **La cave / la carte des vins** (`vins-et-champagnes/`) — bouteilles valaisannes et espagnoles, grands formats, verres en service.
4. **Façade et terrasse en plan large, de jour** (`restaurant-exterieur/`) — avec l’étang Grenon et les montagnes dans le même cadre.
5. **Crans-Montana / panorama des Alpes** (`crans-montana/`) — paysage haute définition (été et hiver).
6. **Moments de service** — tablée, partage d’une paella, ambiance du soir (avec accord des personnes photographiées).
7. **Photos des expériences passées du chef** (DiverXO, StreetXO, ISA) — seulement si Jhonny en possède les droits ou l’autorisation des maisons.
8. **Plats de la carte d’hiver 2026-27** non encore photographiés (rendang, tom yum, lingot de joue de bœuf, Bali Sunset, Jhonny’s Apple Strudel…).

## Vidéo Instagram (Notre histoire)

| Élément | Source | Intégration | Statut |
|---|---|---|---|
| Vidéo https://www.instagram.com/tv/Ce_JqOgIZWY/ | Lien transmis par le client | **Lecteur officiel d’Instagram** (iframe `/embed/`), chargé uniquement au clic du visiteur. Le fichier vidéo n’a **pas** été téléchargé : Instagram ne le permet pas et le brief interdit de contourner ses protections. La couverture affichée avant le clic est la photo `jhonny-setjo-piece-maturee`. | Si le client dispose du fichier original, il peut le fournir : il sera alors intégré directement au site (meilleure qualité, sans dépendre d’Instagram). |



## Recherche complémentaire — terrasse et étang Grenon (décembre 2026)

- Médiathèque du site officiel : les 66 images étaient déjà inventoriées ; aucune photo de terrasse supplémentaire.
- Vidéos officielles (5 fichiers, dont 3 montages identiques) : 4 nouveaux plans fixes retenus (ci-dessus). Les plans portant un titre incrusté ont été écartés ou recadrés hors du texte.
- Wikimedia Commons (photos sous licence libre de l’étang Grenon) : consultation impossible depuis l’environnement de travail (limite de requêtes de l’API). À refaire si l’on souhaite des vues supplémentaires du lac, avec crédit de l’auteur et de la licence, et légendées comme vues de l’étang (jamais comme Madriz).
- Instagram : non consulté (accès bloqué, et le brief interdit de contourner ses protections). Le restaurant peut fournir directement ses originaux.
