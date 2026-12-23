---
name: prelakay-ui
description: "Règles visuelles de Prelakay validées par Marc, à appliquer à CHAQUE travail d'interface sur ce repo : polish, unslop, refonte, nouvel écran, composant, page mobile ou desktop, revue d'UI, passe impeccable ou charles-*. Rappelle : images et illustrations plutôt qu'icônes seules, dégradés (linéaires, radiaux, mesh) dans la palette, illustrations 3D (3dicons « dynamic color »), libellés sur une seule ligne avec « … », pas de titre en double sous la barre mobile, échelle de texte, collisions de classes CSS, vérification en navigateur. Se déclenche sur : polish, UI, design, écran, page, mobile, desktop, accueil, compte, carte, grille, icônes, images, dégradé, gradient, illustration, unslop, refonte, AliExpress."
---

# Prelakay — règles d'interface (Marc, 17 nov. 2026)

Marc ne veut pas avoir à les redire. Elles complètent `CLAUDE.md` (qui prime) et `docs/design-prelakay.md` (couleurs, polices, ton). Lire aussi les « Décisions récentes » de `CLAUDE.md` avant de toucher un écran.

## 1. Plus d'images, de dégradés ; moins d'icônes seules

L'écart avec AliExpress vient surtout de là : leurs écrans sont riches en images et en couleurs, les nôtres étaient des aplats + icônes.

- **Avant de poser une icône seule dans une tuile, une carte ou une grille de services**, se demander si une image ferait mieux : photo produit (`productImage`), photo de scène, ou illustration 3D, ou illustration pris soit sur icons8 ou autres services tierces.
- **Illustrations 3D : pack 3dicons « dynamic color » de Marc (28 nov. 2026 ; remplace le pack premium graphite et or)**, servi **directement** depuis `public/illustrations/3D_Icon_dynamic/` — `front/3dicons-<icone>-front-color.png` (vue de face) et `3d/3dicons-<icone>-dynamic-color.png` (perspective). **Ne jamais copier, déplacer ni retoucher ces fichiers** (règle de Marc). Dans le code : `ic3(nom, vue)` (`lib/ui/icons3d.ts`), le nom de l'app (`eclair`, `magasin`…) relié à l'icône du pack dans `data/illustrations/icons.json`. **Vue de face dans le PWA acheteur et les petites tuiles ; 3D dans les grandes cartes des dashboards.** Toujours par `next/image` (PNG de 500 px). Jamais d'icône avec un symbole monétaire. L'ancien jeu coloré `3dIcon/` n'est plus branché. Crédit dans `data/legal/credits.md`.
- **Photos** : Unsplash n'est pas la seule banque. Pexels et Pixabay (licences libres) sont possibles ; choisir chaque photo en la regardant, jamais sur le seul texte alternatif. Pas de photo de scène sur le catalogue produit.
- **Dégradés** (revient sur « dégradés → aplats » du 13 nov.) : linéaires, radiaux, mesh (plusieurs `radial-gradient` superposés), **dans la palette** : lagon-100 / 300 / 500 / 700 / 900, blanc cassé, et l'or `#f6e7b4` réservé à Prelakay+ et aux Coins (famille or/ambre de la page Coins, comme chez AliExpress). Exemples en place : carte Prelakay+ (`.plusc`), carte wallet (`.stathero`), « Offre du jour » (`.odj-p`), « Sélection mode » (`.abc-hero`). Pas de texte en dégradé.
- Une pastille posée sur une photo doit être **pleine** (fond plein), sinon elle disparaît.

### Illustrations Storyset « Bro » (18 nov. 2026)

- 88 illustrations en SVG + PNG dans `public/illustrations/storyset/bro/`, couleur `#0E6B74` (lagon-500). **Toujours le SVG** (16 à 44 Ko, net partout) ; le PNG (jusqu'à 700 Ko) seulement si un outil exige un bitmap.
- Catalogue unique : `lib/ui/illustrations.ts` (une clé = un usage : `emptyCart`, `notFound`, `sellerOrders`…). Composant : `<Illus name="…" />` (`components/ui/Illus.tsx`) ; état vide : `<EmptyBox illus="…" />`. Ajouter une illustration = une ligne au catalogue, jamais un chemin en dur dans une page.
- **Où** : écrans vides, erreurs (404, 403, hors ligne), pages d'aide, invitations, accueil et pages creuses de l'espace vendeur, bandeaux d'explication. **Pas** sur le catalogue produit, ni plusieurs fois sur un même écran, ni en remplacement d'une photo de produit ou de store.
- **Pièces Coins** : la pièce dessinée `.coin` (or + étoile, `app/proto-next.css`), jamais les pièces 3D `public/illustrations/coins_3D/` (elles portent un « $ »).
- **Avatars** : les 30 avatars fournis par Marc (`public/images/avatar/3D Avatars/<n>.png`, PNG 120 px ; les SVG pèsent jusqu'à 2 Mo) via `lib/hooks/useAvatar.ts` et `<UserAvatar />`.
- **Écartées** : celles qui montrent un « $ » (Coins, Credit card, Finance, Make it rain, Cash Payment : les Coins et le wallet ne sont pas des dollars), les enfants masqués (époque COVID), la colère, le sport, la nature hors sujet.
- Taille : 160 à 200 px dans un état vide ; 120 à 140 px dans un bandeau ; jamais étirée (`.illus` garde ses proportions).
- Photos de scène (Unsplash) : seulement les bandeaux d'identité (connexion, inscription, Enregistrer son commerce). Tout le reste des écrans vides et des erreurs = illustration.

### Matières : mesh, grain, fondu en pixels (25 nov. 2026)

Marc : « radial, mesh, pixel gradient, grainy gradient ». Classes réutilisables dans `app/art.css`, qui se combinent sur un même élément :
- `.mat-mesh` : plusieurs `radial-gradient` lagon (300 / 500 / 700) sur lagon-900, texte blanc ;
- `.mat-grain` : grain fin (bruit SVG en `::before`, `soft-light`) qui casse les bandes ;
- `.mat-pixel` : fondu **tramé** en carrés (`::after`, `public/images/pattern/pixel-fade.svg`, généré avec une graine fixe) qui se densifie vers le bord droit. Une grille régulière masquée n'est pas un fondu (essayée, refusée : elle fait « quadrillage tech »).
- Matière photo de Marc : `public/images/pattern/blob.png` (lagon, 1024 × 1536, 1,3 Mo : toujours via l'optimiseur Next, jamais en `url()` CSS brute). En place : fond de la carte du store à partager.
- **Où** : une surface d'identité par écran (bandeau du profil du store `.spf-hero`, carte à partager, en-tête d'une page vitrine) ; jamais le fond d'un écran de travail, ni derrière un tableau ou un formulaire. Les éléments prennent `isolation:isolate` ; leurs `::before` / `::after` sont pris : ne pas y poser d'autre décor.
- Recettes générales (dithering, halftone, papier, verre cannelé, 22 fonds) : skill `saga-better-ui` › `less-ai/textures.md`.

### Formes 3D en filigrane (19 nov. 2026)

- Packs de Marc `public/illustrations/Squiggle_3D/` et `shape-clay_3D/` (bleu-violet, gris, ≈ 1 Mo chacun, **non versionnés**) : jamais servis tels quels. `node scripts/deco-tint.mjs` les teinte en lagon ou en or **en gardant le relief** et écrit des WebP de 10 à 40 Ko dans `public/illustrations/deco/` ; ajouter une forme = une ligne dans la liste du script.
- Usage : **sous** une photo (filigrane qui dépasse d'un coin), en débord entre deux sections, ou très atténuées (opacité 0,14 à 0,2) sur une bande lagon sombre. Composant `<DecoShape />` (`components/proto/landing.tsx`) : `aria-hidden`, sans clic, jamais sur du texte (sur mobile, la placer sur la photo).
- Le conteneur qui les reçoit coupe le débordement horizontal (`overflow-x: clip`, qui ne casse pas un `position: sticky`).
- Écartées : les mains (manchettes violettes, et changer leur teinte abîme la peau).
- Gabarit des pages vitrines : voir **§ 1 ter** (validé par Marc le 19 nov. 2026).

### Dessins en CSS (18 nov. 2026, Marc : « à garder pour d'autres usages »)

Quand il manque une image et qu'un objet simple suffit (pièce, badge, ticket, sceau, pastille de statut), le **dessiner en CSS** plutôt que chercher une illustration ou poser une icône seule. Exemple en place : la pièce Coins.

- **Où** : `app/art.css` (une section par objet, commentée) + un composant dans `components/art/` (`<Coin />`, `<Coin big />`, `<CoinPile />`). Réutiliser avant de redessiner.
- **Recette** : un disque ou une forme en `border-radius` ; un `radial-gradient` décentré (reflet clair en haut à gauche → teinte → ombre) pour le volume ; **une** ombre portée douce teintée de la couleur de l'objet (jamais d'ombre intérieure en bordure : le contrôle impeccable la prend pour une bordure latérale) ; un symbole Font Awesome au centre dont la taille suit `font-size`.
- **Composition** : plusieurs objets en `position:absolute` avec tailles et angles différents (`rotate`) pour donner du mouvement (le tas de pièces de l'en-tête Coins).
- **Couleurs** : palette uniquement (famille lagon ; or/ambre pour les Coins et Prelakay+). Pas de symbole monétaire (« $ ») sur une pièce.
- **Taille** : nette de 16 à 120 px ; tailles mobile dans un `@media (max-width:767px)` du même bloc.
- Toujours `aria-hidden` : le nombre ou le texte voisin porte le sens.

## 0. Données éditables

Tout fichier de données modifiable par Marc vit dans `data/` (JSON avec une clé `_lisezmoi` qui explique le format) : `social.json`, `universites.json`, `geo/sud-communes.json`, les **documents légaux et les crédits en Markdown** (`legal/*.md`, affichés par `<MdDoc />`, 27 nov. 2026), et **toutes les FAQ dans `data/faq/`** (`buyer`, `seller-space`, `payment-partner`, `delivery-partner` ; la FAQ ambassadeurs est retirée avec le programme, 20 déc. 2026). Une page trop chargée envoie ses détails (profils, objections, engagements, chiffres secondaires) dans sa FAQ ; une FAQ s'affiche toujours avec `components/proto/faq.tsx` (`FaqThemes`, `FaqSheet`, `FaqRow`), jamais avec un `<details>` écrit à la main. Un chiffre qui vit dans le code s'écrit en variable (`{COINS}`). Le code les charge et les type (`lib/data/project.ts`, `lib/data/credits.ts`) ; jamais de contenu éditable écrit en dur dans un `.ts`.

## 1 bis. Gabarits par type de page (captures `prototype/FIX/templates/`, app AliExpress)

À reprendre en structure, avec nos couleurs, nos mots et nos règles (pas de prix en $, pas de « Choice », « SuperDeals », jeux ni rouge AliExpress).

- **Haut d'écran de sous-page** : flèche retour, titre à gauche ou centré, 1 à 3 icônes à droite (recherche, partage, réglages). Pas de titre répété dessous.
- **Accueil** (`home-2/3`, `home-apres-defilement`) : au défilement, les catégories deviennent des **onglets collants** sous la recherche, avec les sous-catégories en puces.
- **Liste groupée** (paramètres, profil : `settings-1/2`, `profile-details`) : rangées pleine largeur de 56-64 px, libellé à gauche, valeur grise à droite, groupes séparés par une bande grise ; action destructive (Se déconnecter) en bas, seule.
- **Cartes coupon** (`coupons-pages`, `profile-pages`) : montant en très grand, minimum dessous, code, bouton « Utiliser » en pastille ; puces de filtre en haut ; barre du bas Historique / Obtenir plus / Règles.
- **Commandes** (`order-pages`) : recherche, onglets de statut défilants, une carte par store (statut + date, produit, total, « Laisser un avis = +Coins », actions en pastilles à droite).
- **Panier** (`panier-3/5/6`, `recapitulation-panier`) : groupes par store, bloc « Indisponibles » en miniatures, « Paiements sûrs », « Plus à découvrir » ; récapitulatif = feuille du bas avec miniatures puis lignes de calcul.
- **Fiche produit** (`fiche-produits`) : photo pleine largeur + compteur, bande de miniatures, titre 2 lignes, note · vendus, encadré prix (prix, ancien prix, coupons du store).
- **Wishlist** (`wishlist-*`, `add-in-wishlist`) : onglets Tous / Mes listes ; ligne article = photo, nom 2 lignes, baisse de prix depuis l'ajout, « Ajouter au panier » ; listes avec partage ; après le cœur, feuille « Ajouté · Ajouter à une autre liste ».
- **Stores suivis** (`followed-store-page`) : « Découvrir d'autres stores » en cartes défilantes, puis par store : logo, nom, note · abonnés, « Visiter », 3 produits.
- **Feuilles du bas** (adresse `press-pastille-addresse`, wishlist, récapitulatif) : titre + croix, liste de choix avec la sélection cochée, actions en bas (principale pleine, secondaire grise).
- **Page d'abonnement** (`prelakay-plus-*`) : bandeau coloré, paquet de coupons en cartes, produits à prix réduit, bouton d'adhésion collé en bas.
- **Suggestion** (`suggestion-page`) : encadré gris d'explication, titre, bouton principal, liste des suggestions envoyées (vide = illustration).
- **Espace vendeur** : structure Seller Center AliExpress ; mêmes règles (illustrations Bro sur les pages creuses, dégradés de la palette sur les cartes de chiffres, une ligne par libellé).

## 1 ter. Mini landing pages (validé par Marc le 19 nov. 2026 : « nickel »)

Modèle : `/partenaires/paiement`, `/partenaires/livraison` (`/ambassadeurs` est retirée le 20 déc. 2026 : elle mène à `/invite`) — composants de `components/proto/landing.tsx`, styles `.mlp-*` (`app/proto-next.css`). À réutiliser pour toute page vitrine (Prelakay+, devenir vendeur, programme futur), jamais à recopier à la main.

**Ordre des sections — une idée chacune, l'image porte la page :**
1. `LandingHero` : photo plein cadre (Unsplash, choisie en la regardant), voile lagon côté texte (gauche sur bureau, bas sur mobile), titre 52 px / 34 px, une phrase de promesse, **un** bouton clair « verbe + objet » qui descend à `#candidature`, deux réassurances cochées. Une forme 3D déborde du bandeau sur la section suivante.
2. `LandingWhy` : 3 ou 4 avantages en liste numérotée `01 02 03` (chiffres lagon, police de titre), **une phrase** chacun ; à côté, une photo 4:5 arrondie posée sur une forme 3D en filigrane qui dépasse d'un coin.
3. `LandingSteps` : les étapes (+ « Ce qu'il faut fournir » si besoin) sur une **bande lagon sombre** en dégradé mesh, frise numérotée, deux formes d'argile atténuées (opacité 0,14 à 0,2) aux coins.
4. `LandingFaq` : la FAQ de la page (`data/faq/<page>-faq.json`) **empilée sur une colonne** ; de l'autre côté, une illustration Storyset collée au défilement (`position: sticky`), posée sur une forme 3D. Tout ce qui chargeait la page (profils, objections, engagements, gains détaillés) vit ici.
5. `LandingApply` : le formulaire dans un panneau centré (880 px max), une forme dorée sur son coin, le contact en dessous.

**Illustrations et images :**
- Une photo par usage (bandeau, « Pourquoi »), jamais deux fois la même ; une **illustration Storyset** pour la FAQ, choisie par sujet et sans « $ » (paiement = `partnerPayment` « Connecting teams », livraison = `delivery`).
- Formes 3D teintées (`public/illustrations/deco/`, voir « Formes 3D en filigrane ») : sous une photo, en débord entre sections, atténuées sur la bande sombre. Jamais sur du texte, jamais cliquables.
- **Aucun compteur** sans vrai chiffre vérifiable (« Wallet », « Haïti + diaspora » ne sont pas des chiffres) : on retire plutôt que d'inventer.
- Rien ne s'anime à l'arrivée ; seuls le survol (souris) et l'appui répondent (la flèche du bouton glisse de 3 px).

**Responsive (Marc : « très cool », à garder pour toutes les pages générées) :**
- **Bureau (≥ 1024 px)** : bandeau arrondi (24 px) dans la grille, sections en deux colonnes (texte 1,1 / image 0,9 ; FAQ 1,3 / illustration 0,7), étapes en 4 colonnes reliées par un trait.
- **Tablette et mobile (< 1024 px)** : une seule colonne ; bandeau **bord à bord** à 78 svh, sans arrondi, texte en bas sur le voile ; bouton principal pleine largeur (exception admise : c'est l'action de la page) ; bande des étapes bord à bord en frise **verticale** (numéros à gauche) ; l'illustration de la FAQ passe **au-dessus** des questions, réduite (220 px), sans `sticky` ; la photo de « Pourquoi » à 86 % de la largeur, centrée.
- Bord à bord = marge négative `calc(-1 * var(--margin))` ; le conteneur `.mlp` coupe le débordement horizontal (`overflow-x: clip`) : vérifier `scrollWidth == largeur d'écran` à 390 et 1280 px.
- Espacement vertical généreux et régulier : 96–104 px entre sections sur bureau, 72 px sur mobile ; titres de section 36 px / 28 px, `text-wrap: balance`.

## 1 quater. Landing page `www.prelakay.com` (dépôt public `Prelakay-landing`, 25 nov. 2026)

La landing vit **hors de ce dépôt** (SEO renforcé, analytics, vitrine pour les développeurs). Avant
d'écrire : skills `prelakay-overview` (faits, messages, mots interdits) et `saga-better-ui`
(`rules/stripe.md`, `rules/aesop.md`, `less-ai/`). Même charte, mêmes polices, même lagon ; aucun
chiffre sans source.

**Dépendances** (Marc : « j'en aurai besoin pour la landing ») — à installer **dans `Prelakay-landing`**,
pas dans le PWA ; chacune annoncée et consignée (règle 5), versions vérifiées avec `npm audit` :

| Besoin | Dépendance | Pour quoi |
|---|---|---|
| Cadre | `next` 16, `react` 19 | même pile que le PWA, rendu statique (SSG) pour le SEO |
| Mouvement | `motion` (déjà dans le PWA) | entrées, hero, word-by-word, stacking cards |
| Défilement doux | `lenis` | défilement fluide des sections (désactivé sous mouvement réduit) |
| 3D | `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei` | objet 3D du hero (carte de store, colis, pièce) |
| Carte 3D d'Haïti | `@takram/three-geospatial` (takram-design-engineering) | globe ou relief qui situe les stores et la diaspora |
| Splats 3D | `@sparkjsdev/spark` | scène photo réaliste en Gaussian splats (vitrine, comptoir) — seulement si une vraie capture existe |
| Shaders | `shader-effects-inc/shaders` | fonds grain, mesh animé, dithering en GPU pour le hero |
| GPU dans l'agent | `vercel-labs/vgpu` (skill + MCP) | aide à écrire et vérifier les shaders ; outil de travail, pas une dépendance du site |
| Formulaires | `react-hook-form`, `zod` | liste d'attente, candidature vendeur |
| Anti-robot | Turnstile (script Cloudflare, sans paquet) | formulaires publics (`CLOUDFLARE.md` § 6) |
| E-mails | `resend` | confirmation d'inscription à la liste d'attente |
| Mesure | `posthog-js` ou Cloudflare Web Analytics | conversions de la landing (sans cookie de pistage par défaut) |
| Contenu | `react-markdown` + `remark-gfm` (déjà dans le PWA) | blog `/fr/blog/<slug>` (liens des actualités vendeur) |
| Images | `next/image` + R2 (`img.prelakay.com`) | photos optimisées, AVIF/WebP |

Règles : la 3D et les shaders **chargés à la demande** (`next/dynamic`, `ssr:false`) et seulement
au-dessus de la ligne de flottaison s'ils portent le hero ; repli en image fixe sur mobile modeste et
sous `prefers-reduced-motion` ; objectif mesuré en 4G normale (20 nov.) : le texte du hero s'affiche
avant toute 3D.

## 1 quinquies. Dashboards vendeur et admin (Marc, 25 nov. 2026 : « aéré, malléable, coloré »)

- Fond de page teinté lagon (`#edf2f2`), cartes claires arrondies 20-24 px, **une** ombre douce, 20 px entre les cartes, 24 px dans les cartes. Jamais une carte dans une carte : une grille de chiffres ou de raccourcis se pose directement sur le fond (`.adq`).
- En-tête blanc : logo + nom de l'espace, recherche en squircle au centre, actions rondes à droite, compte en squircle. Rien de démo dans l'en-tête (raccourcis de démo → palette Ctrl+K).
- Menu : bouton « réduire » en haut ; groupes toujours ouverts ; page active en lagon plein, sous-page active en lagon-100.
- La couleur vit dans les repères : puces d'icônes teintées (palette des graphiques), page active, indicateur capital ; les surfaces de travail restent neutres.
- **Tuile capitale aux couleurs de Prelakay** (Marc, 3 déc. 2026 : « oui, avec la couleur de Prelakay ; je parlais de dégradé générique, pas du branding ») — lève « sans tuile sombre » du V4 dans les quatre dashboards (vendeur, console, Prelakay Import, partenaires) : la 1re tuile de `.vz-tiles` et la classe `.tile-cap` prennent le mesh lagon (lagon-300 / 500 sur lagon-900), texte blanc, pastilles d'évolution verte ou rouge sur fond clair, bouton plein en blanc. Une par rangée ; jamais un dégradé hors palette.
- Listes : onglets en pastilles hors carte (avec compteur), statuts en pastilles (point + mot), pagination au-delà de ~15 lignes.

## 2. Texte

- **Libellés sous icônes (grilles, raccourcis, services) : une seule ligne.** Envelopper le texte dans `<span className="ell">` (« … » si ça ne tient pas) et rendre les colonnes rétrécissables : `grid-template-columns: repeat(n, minmax(0, 1fr))`, items `min-width: 0`. Si le « … » mange le sens (« Prêtes pou… »), **raccourcir le libellé** façon AliExpress (« À retirer », « Historique », « Inviter ») et garder le nom complet en `aria-label`.
- **Échelle** : pastilles du haut 32 px de haut et texte 12 px ; libellés sous icônes 12 px ; icônes de grille 20-22 px ; titres de section 20 px sur mobile. Vérifier qu'aucun texte ne passe à la ligne là où il ne devrait pas, à 360 px.
- Français, vouvoiement. Rien d'inventé (chiffres, avantages, avis) : ce qui n'est pas décidé va dans `docs/openQuestions.md`.

- **Textes et langue (24 nov. 2026)** : tout texte nouveau ou modifié s'écrit dans `data/i18n/fr.json` et s'affiche par `t("groupe.cle")` (`useT()` de `lib/i18n/useT`), jamais en dur ; le créole remplira `ht.json` avec les mêmes clés. Variables sans accent (`{name}`, `{n}`), pluriel `{ "one", "other" }`.

## 3. Mobile

- **Aucun titre en double** : si la barre du haut (`MTop`) affiche le titre, la page ne le répète pas → classe `m-sr` (masqué à l'écran, lu par les lecteurs d'écran). Pas de lien « ‹ Retour » dans la page. Pages à bannière d'identité (store, pages vitrines) : c'est la barre qui ne répète pas.
  - Desktop (pas de `MTop`) : le même `<h1 className="m-sr">` sert de titre visible, dans une rangée `titre + action` (ex. `.evp-h` sur Events) ; jamais un second `<h1>` réservé au desktop.
- **Actions de la barre du haut (mobile)** : à droite du titre, une ou deux icônes au plus (`<span className="mt-acts">`), seulement pour une action **qui existe déjà** sur la page ou dans le produit. Branchées dans `MTop` (`components/proto/shell.tsx`). En place : panier = poubelle (retire les articles cochés, confirmé) + partager ; centre de messages = tout lire + réglages ; fil d'un store = visiter le store ; Events = historique (`/events?vue=passes`) ; détail de commande = support ; Retours = centre d'aide ; store = chercher dans le store. Sur desktop, la même action vit dans la page (bouton texte).
- Mobile = l'app AliExpress du Play Store (captures dans `prototype/FIX/`) ; desktop = le site AliExpress. Tablette = desktop pour l'instant.
- Cibles tactiles ≥ 44 px, `:focus-visible` lagon, `prefers-reduced-motion` respecté, rien ne s'anime au premier affichage.
  - Petite icône : agrandir la zone par un `::after` centré (`width/height: max(100%,44px)`), jamais le dessin ; deux zones ne se chevauchent pas. **Ne pas** mettre `position:relative` sur un élément déjà en `position:absolute` (cœur et panier des cartes : régression du 19 nov.).
  - **Survol** : toute règle `:hover` dans `@media (hover:hover) and (pointer:fine)` (sinon il reste collé après un toucher). Ce qui doit rester visible sans survol (cœur des cartes) a sa règle `@media (hover:none)`.
  - **Appui** : `scale(.96)` sur les petits contrôles (jamais sous 0,95), changement de fond sur les rangées et cartes larges. Onglets : sélection par la couleur et le trait, jamais par la graisse.
  - Montants : `tabular-nums` (classe `.tnum` ou `.price`), `<Money />` pour un montant qui change.
- Pas de bouton pleine largeur hors barre d'action fixe.

## 4. CSS

- **Coins en squircle (Marc, 25 nov. 2026)** : tout `border-radius` qui arrondit un coin est suivi de `corner-shape:squircle` ; un **cercle ou une pilule** (`50%`, `var(--radius-pill)`, `999px`) est suivi de `corner-shape:round` (sinon il hérite du squircle d'une autre règle et devient un carré arrondi). Les navigateurs sans `corner-shape` gardent l'arrondi classique.
- **Le squircle partout (Marc, 27 nov. 2026 : « l'UI casse quand le bouton est squircle et pas l'input »)** : champs, recherches, pistes de tri et d'onglets, pastilles de filtre, quantité, groupes d'export, pastilles de l'en-tête → `border-radius` 10-12 px + `corner-shape:squircle` ; l'option dans une piste = rayon de la piste − sa marge (12 − 3 → 9 px). **Restent ronds seulement** : compteurs, avatars (et photos rondes de store ou de catégorie), barres de progression. **Tout le reste passe en squircle** (Marc, 28 nov. 2026) : boutons-icônes (30 % de rayon), points de statut (32 %), cases radio, interrupteurs, pastilles de couleur, point « vous êtes ici » de la carte. Remplace « pastilles de filtre et puces restent rondes » du 27 nov. au matin.
- **Champs sans bordure par défaut (Marc, 27 nov. 2026)** : `.field` est rempli (`rgb(5 42 46 / .055)`), sans filet ; au focus, fond blanc et filet lagon ; en erreur, filet rouge. Même chose pour les recherches en pilule (`.ls-s`, `.sq-f`, `.sup-search`). Bloc à la fin de `app/proto-next.css`.
- **Couleurs des graphiques** (dans la charte depuis le 25 nov.) : `--vz-a` (lagon, série principale), `--vz-1` à `--vz-4` (bleu, orange, vert, ambre) pour les catégories, `--vz-mute` ; jamais hors des graphiques ; une couleur n'est jamais la seule information (légende, valeur, « Voir les données »).
- Avant de créer une classe, **vérifier qu'elle n'existe pas** : `grep -nE "\.<classe>([^a-zA-Z0-9_-]|$)" app/*.css`. (`.nf` était la page 404, `.nv` une infobulle de graphique : deux collisions le 17 nov.)
- Nouveaux styles en fin de `app/proto-next.css`, dans un bloc daté et commenté (le pourquoi, pas le quoi).
- Liens et navigation : `import Link from "@/components/i18n/Link"` et `@/lib/i18n/navigation` (jamais `next/link` ni `next/navigation`), sinon l'adresse perd `/fr` (FIX #5).
- Pas de Tailwind, pas de shadcn ; une dépendance utile s'ajoute, annoncée et consignée dans `CLAUDE.md` (règle 5 du 24 nov. 2026). Icônes : Font Awesome via `lib/icons/registry.ts` **jusqu'à la bascule vers Tabler Icons** (§ 10) ; d'ici là, ajouter l'icône au registre depuis les paquets déjà installés.

## 4 bis. Formulaires et suivis (Marc, 3 déc. 2026)

- **Un choix dans une liste = la liste Prelakay** (`Select`, `components/proto/select.tsx`) : jamais un `<select>` natif, jamais des pastilles radio pour un choix entre plusieurs valeurs (type de société, véhicule, pièce…). Exception : deux ou trois cartes illustrées quand l'image aide à choisir (type de store).
- **Type + valeur côte à côte** : « Indépendant / Société » puis le nom de la société ; « CIN / NIF / Passeport » puis le numéro → `IdField` (`components/ui/IdField.tsx`), grille `.idf-r`, sur une ligne dès 600 px.
- **Dates en J/M/A** : `DateField` (texte, les barres se posent seules, « date inexistante » et « dans le futur » en direct), jamais `type="date"` (format du navigateur, américain sur certains téléphones).
- **Règles de saisie en direct, contour rouge avant l'envoi** (`lib/domain/fields.ts`, testé) : un nom n'a pas de chiffre (`NameInput`) ; un numéro de pièce ou de téléphone n'a que des chiffres (CIN, NIF : 10 ; passeport : lettres et chiffres) — le caractère refusé ne s'écrit pas et le message « Seulement des chiffres » s'affiche.
- **Ne jamais redemander ce qu'on sait déjà** : un indépendant ne donne pas de « nom » à l'étape activité si le prénom et le nom de la pièce suivent.
- **Deux suivis, pas plus** (`components/ui/Track.tsx`) : `OrderTrack` pour une commande ou un colis, `OnboardingTrack` pour un dossier ou un parcours d'inscription — même dessin `●────●────○` (celui de Prelakay Import), étape en cours en lagon, faite cochée, refusée en rouge ; sous 600 px seul le libellé en cours reste écrit. `StepsBar` les utilise. Ne plus créer de frise, de barre de progression ou de « 1/4 » à la main.
- **Anti-robot** : les dossiers KYC passent par Cloudflare Turnstile (`components/ui/Turnstile.tsx`) à l'étape d'envoi ; sans clé, rien ne s'affiche.

## 5. Vérifier avant de dire « fini »

- Captures Playwright (script dans le dossier temporaire de la session) à **360 et 390 px** en mobile (`isMobile`, `hasTouch`) et **1280 px** en desktop, puis les **regarder**.
- Pour les doublons ou les manques sur beaucoup de pages, un **audit mécanique** sur `ALL-LINKS.md` plutôt que des sélecteurs devinés.
- L'état de démo est dans `localStorage` (`pk-demo-v1`) : pour tester un panier ou des notifications, l'écrire directement, et le vider pour revoir les données de démo.
- Une seule passe `tsc --noEmit` + `eslint` sur les fichiers touchés à la fin du lot (Marc préfère une vérification groupée).

## 6. Les 20 lois d'UX (Marc, 26 nov. 2026)

Référence complète, avec où chaque loi est déjà appliquée : `docs/specs/UX-LAWS.md`. À chaque écran,
avant de dire « fini », cinq questions :

1. **Von Restorff** — quel est le seul élément qui doit sauter aux yeux ? (un indicateur capital, un bouton plein par zone)
2. **Rasoir d'Occam** — qu'est-ce que je peux retirer ? (texte évident, toast quand le résultat se voit, bouton qui ne change rien)
3. **Reconnaissance plutôt que rappel** — l'utilisateur doit-il se souvenir de quelque chose ? Proposer : suggestions, photos, palette.
4. **Effet par défaut** — le bon choix est-il déjà fait ? (période, tri, onglet, « rester connecté »)
5. **Pic-fin** — la fin du parcours est-elle soignée ? (confirmation sur place, remerciement, chiffre gagné)

Et toujours : une section à la fois (divulgation progressive), une carte par sujet (région commune), la
distance au but visible (gradient d'objectif), la complexité absorbée par l'app (Tesler), même apparence
= même comportement (similarité).

## 7. Les 10 conseils d'UX de Marc (1er déc. 2026 — « qui changent tout »)

À appliquer à chaque écran ; valeurs dans nos tokens (`--ease-out`, `--t-press`, `--t-menu`), toujours un repli sous `prefers-reduced-motion`.

1. **Confirmer une réussite par une petite pulsation du bouton** (1 → 1,06 → 1, 220 ms, `--ease-out`) au lieu d'un toast : « Copié », « Enregistré », « Ajouté ».
2. **Faire grandir l'élément au lieu de le remplacer** : une carte qui s'ouvre s'étire depuis sa place (transition de hauteur / `view-transition-name` partagé), l'œil ne la perd pas.
3. **Enchaîner les icônes avec un léger flou** : l'ancienne sort (opacité 0, `blur(4px)`, échelle 0,8, 120 ms), la nouvelle entre (160 ms) — jamais un remplacement sec (cœur, copier → coché, play → pause).
4. **Effet élastique en bas des pages** : laisser le rebond natif (`overscroll-behavior` par défaut sur la page) ; les listes internes gardent `contain` pour ne pas entraîner la page.
5. **Faire apparaître les éléments avec un masque** (`clip-path: inset(0 0 100% 0)` → `inset(0)`, 240 ms) pour les révélations de contenu (reçu, panneau, résultat), pas un simple fondu.
6. **Un seul point focal à la fois** : un seul bouton plein par vue, une seule richesse (matière, couleur, animation) par écran.
7. **Plus une action est fréquente, moins elle s'anime** : navigation, onglets, Ctrl+K, cocher une case = instantané ; célébrations réservées aux moments rares (première vente, commande retirée).
8. **Loi de Fitts** : cibles de 44 px au moins, l'action principale grande et près du pouce (barres du bas), les actions destructives loin d'elle.
9. **Loi de Hick** : peu de choix visibles d'un coup — au-delà de 5 à 7, regrouper, filtrer ou chercher (listes Prelakay avec recherche dès 9 options).
10. **Seuil de Doherty** : répondre en moins de 400 ms — retour visuel immédiat à l'appui (`:active`, état « en cours » sur place), squelettes au-delà, jamais d'écran blanc entre deux pages.

## 8. Typographie : les dix réglages (Marc, 20 déc. 2026 — `prompt-temp.txt`)

1. **Réserver la largeur du gras** : un mot qui passe en gras au survol ou à la sélection ne pousse pas la ligne — pseudo-élément invisible portant le texte en gras (`content: attr(data-t)`, `font-weight: 600`, `height: 0`, `visibility: hidden`). Rappel : nos onglets changent de couleur, jamais de graisse.
2. **Recentrer le texte** : `text-box: trim-both cap alphabetic` sur les boutons, pastilles et titres posés dans une boîte (les jambages laissent le texte un peu bas) ; repli sans effet ailleurs.
3. **Souligné lisible** : `text-underline-offset: .2em` et `text-decoration-skip-ink: auto` — le trait ne coupe plus les g et les y.
4. **Exposants sans trou** : `sup, sub { line-height: 0 }` (« 1er », « m² »).
5. **Titres fluides** : `font-size: clamp(…)` plutôt que des paliers par point de rupture.
6. **Sigles en petites capitales** si un sigle en majuscules crie (`font-variant-caps: all-small-caps`) — HTG, SHS, KYC restent lisibles sans dominer.
7. **Guillemets typographiques** « … » et apostrophe courbe ’ dans les textes (`fr.json`) ; jamais " ou ' droits à l'écran.
8. **Noms de fichiers coupés au milieu** (« facture-2026…-12.pdf ») pour garder l'extension — jamais d'ellipse en fin.
9. **Césure dans les colonnes étroites** : `hyphens: auto` (avec `lang="fr"`) sur un texte courant de moins de ~40 caractères par ligne ; jamais sur les titres ni les montants.
10. **Cartes de même hauteur** : un titre long est coupé par `line-clamp` (2 lignes sur les cartes produit), le nom complet en `title` ou `aria-label`.

## 9. Mise en page : une échelle, une grille, des conseils pratiques (Marc, 20 déc. 2026)

**Règles d'espacement** (s'appliquent à tout écran nouveau ou repris ; l'existant migre page par page) :
1. **Une seule échelle : 8 · 16 · 24 px** (et ses multiples, 32, 48, 64 pour les sections). Pas de 13, 18, 20 px « à l'œil » — les 20 px entre cartes des dashboards (25 nov.) passent à 24 au fil des reprises.
2. **Grouper** : 8 px dans un groupe, 24 px entre deux groupes.
3. **Une seule marge** : tout commence sur la même ligne verticale.
4. **Padding égal** : le même espace intérieur dans toutes les cartes d'une même famille.
5. **Place pour le pouce** : un bouton fait **48 px** de haut, 8 px entre deux boutons (remplace le minimum de 44 px pour les boutons ; 44 px reste le minimum d'une zone tactile d'icône).

**Grille de bureau** (landing et pages vitrines) : maquette 1440 × 820 px, marge de 32 px tout autour, **12 colonnes de 82 px, gouttières de 24 px**, rangées de 40 px ; chaque bloc se cale sur les colonnes.

**Les conseils pratiques** :
- aligner à gauche un texte long ; le texte remplit environ la moitié du bouton ; corps de texte en graisse normale ; interligne serré sur les titres ;
- ombres en couches (deux ombres douces plutôt qu'une dure) ; casse de phrase partout ; texte teinté sur un fond coloré (lagon-100 sur lagon-900, jamais gris) ; aligner sur la ligne de base ;
- **des libellés, pas des placeholders** (le placeholder disparaît à la saisie) ; une teinte par couleur ; plus de padding sur les côtés qu'en haut et en bas ;
- **dire ce que fait le bouton, avec le chiffre** : « Payer 4 250 HTG », pas « Payer » ;
- plus d'espace au-dessus d'un titre qu'en dessous ; nombres alignés à droite (`tabular-nums`) ; écart = hauteur du petit texte ;
- **un appel à l'action dans chaque écran vide** (illustration + phrase + bouton) ; boutons plus grands sur la landing ;
- « couleurs atténuées en mode sombre » : sans objet (mode sombre retiré le 12 nov. 2026).

## 10. Icônes : Tabler Icons en duotone (décidé le 19 déc. 2026, bascule à faire)

- **Jeu principal : Tabler Icons** (MIT, ~5 900 icônes) — il couvre tout le projet ; Iconly (`public/iconly-icons/`, 100 icônes par style) est écarté comme jeu principal, BoxIcons ne sera jamais appliqué.
- **Ton duotone de l'app** : le contour Tabler (trait 1,75) en couleur de texte, et la version pleine (`filled`) de la même icône **derrière, en lagon transparent** (`--lagon-500` à ~18 %), exactement superposée. Une icône sans version pleine garde le contour seul.
- La bascule se fait **dans une passe dédiée**, par le registre `lib/icons/registry.ts` (les pages appellent le registre, jamais un paquet) ; Font Awesome reste en place jusque-là.
- Icône décorative : `aria-hidden` ; bouton-icône : nom accessible et focus visible.

## 11. Dashboards : quatre critères à chaque page (Marc, 20 déc. 2026)

Penser comme l'équipe d'exploitation d'une grande marketplace (Amazon, AliExpress, SHEIN) : chaque page de dashboard (admin, vendeur, livreur, Import, partenaires) doit répondre, dans son message calculé et ses tuiles, à au moins un de ces quatre critères — et dire lequel :
1. **Rentabilité** — ce que la page rapporte ou coûte (marge, commission, coût d'un coupon face à son gain) ;
2. **Canaux d'acquisition** — d'où viennent les visites, les commandes, les stores (partages, pubs, parrainage) ;
3. **Objectifs** — le chiffre face à sa cible décidée (retrait ≥ 85 %, 20-30 stores, SHS ≥ 80) ; une cible non décidée ne s'affiche pas ;
4. **Focus** — ce qui demande une action maintenant, en tête.

**Grandes cartes qui disent peu** : une carte large avec un seul chiffre reçoit un **petit graphique** qui ajoute une information sur le même sujet (évolution sur 7 ou 30 jours, répartition) — jamais un graphique décoratif ni un chiffre inventé ; Nivo, couleurs `--vz-*`.

## 11 bis. Boutons qui répondent (Marc, 20 déc. 2026)

Quatre états à réutiliser plutôt qu'un toast (recettes : `saga-better-ui` › `catalog/components.md`) : **chargeur puis coche** (payer, envoyer : largeur figée pendant l'état), **maintenir pour remplir** (action destructive ou irréversible, accessible au clavier), **secousse sur erreur** (le champ ou le bouton, jamais la page, avec le message écrit), **grandir vers l'écran suivant** (le bouton devient le panneau suivant, élément partagé).

## 12. Choisir un composant avec Marc

Quand plusieurs motifs conviennent (hero, navigation, bouton d'action, carte, transition), **demander à Marc lequel il préfère** en une liste courte, une ligne par candidat :

`[composant] · [comment il sera construit dans notre pile] · [niveau d'adaptation à Prelakay : faible / moyen / fort]`

Ne pas demander si Marc a déjà nommé le motif ou fourni une référence claire. Les catalogues (navigations, boutons, heros, VengeanceUI) vivent dans `prelakay-landing` › `references/` ; un composant shadcn ou Tailwind est **traduit dans nos styles**, jamais installé tel quel.

