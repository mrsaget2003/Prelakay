---
name: saga-better-ui
description: "Super-skill d'interface de SAGA, pour une landing page ou une app : sortir du « fait par une IA » en reprenant les règles des marques qui font référence (Apple pour l'animation, Duolingo pour l'onboarding, Linear pour l'UI, Pentagram pour la typographie, Muji pour le minimalisme, Airbnb pour la recherche et les filtres, Aesop pour la direction artistique, Notion pour les dashboards, Stripe pour les landing pages, Framer pour les micro-interactions), les matières et effets « less-AI » (grainy, pixel et mesh gradients, dithering, halftone, papier, verre cannelé, blur-in, text scramble, word-by-word, parallax, stacking cards, transitions de page, marquee, curseurs, sons), les 12 principes de l'animation, les lois de l'UX, une échelle d'espacement et une grille, dix réglages de typographie et un catalogue de composants (navigations, boutons, états de bouton, heros, vingt effets de mouvement). N'imite jamais l'identité d'une marque : il adapte ses règles à l'identité du projet. Se déclenche sur : saga-better-ui, better ui, less ai, non-ai slop, like Apple, like Linear, like Stripe, like Notion, like Airbnb, like Duolingo, like Aesop, like Muji, like Pentagram, like Framer, grainy gradient, pixel gradient, mesh gradient, dithering, halftone, paper texture, fluted glass, text scramble, word-by-word, parallax, stacking cards, logo marquee, spotlight cursor, custom cursor, click sound, hover sound, principes d'animation, loi de Fitts, Hick, Miller, Jakob, Postel, Doherty, navigation morphing, hero, CTA, bouton animé, typographie, grille, espacement, lenis, react bits."
---

# saga-better-ui — un écran qui n'a pas l'air généré

SAGA (25 nov. 2026, `prototype/FIX/_FIX-2.md`) : « un skill qui regroupe différents skills ; les
*rules* sont les règles recueillies sur les plateformes créées par la marque ; l'onboarding,
l'animation, la typo… sont les skills qui permettent de les reproduire et de les améliorer. Le skill
ne copie pas l'identité visuelle des marques : il adapte le travail à ton identité visuelle. »

Il est écrit pour servir sur n'importe quel projet (SAGA le publiera peut-être sur GitHub).
Dans un projet qui a ses propres règles (`CLAUDE.md`, skill d'UI du projet, charte), **celles-ci
priment** : ce skill dit *comment* bien faire, la charte dit *avec quoi*.

## 1. Avant tout : l'identité

Une marque de référence prête une **méthode**, jamais une couleur, une police, un logo ni un ton.
Avant d'appliquer quoi que ce soit, avoir sous la main :

- la **charte** du projet (couleurs, polices, rayons, ton). Sans charte → lancer le sous-skill
  [`master-design`](../master-design/SKILL.md), qui la construit par questions ;
- le **produit** en une phrase et ce que la personne vient faire sur l'écran.

Test à chaque choix : *« si je remplace le nom du produit, l'écran tient-il encore ? »* Si oui,
le choix vient d'un template, pas du produit.

## 2. Choisir la référence selon l'écran

| L'écran | La référence | Fichier |
|---|---|---|
| Ce qui bouge : entrées, sorties, transitions, appui | Apple | [rules/apple.md](rules/apple.md) |
| Premier lancement, inscription, dossier en étapes | Duolingo | [rules/duolingo.md](rules/duolingo.md) |
| Outil de travail dense : listes, tableaux, admin, palette ⌘K | Linear | [rules/linear.md](rules/linear.md) |
| Titres, hiérarchie, échelle, grille de texte | Pentagram | [rules/pentagram.md](rules/pentagram.md) |
| Écran qui doit respirer, réduire, retirer | Muji | [rules/muji.md](rules/muji.md) |
| Recherche, filtres, résultats, carte | Airbnb | [rules/airbnb.md](rules/airbnb.md) |
| Ambiance, photo, matière, ton d'une page vitrine | Aesop | [rules/aesop.md](rules/aesop.md) |
| Dashboard, espace de travail réorganisable, vues | Notion | [rules/notion.md](rules/notion.md) |
| Landing page, page produit, tarifs | Stripe | [rules/stripe.md](rules/stripe.md) |
| Survol, appui, bascule, retour d'action | Framer | [rules/framer.md](rules/framer.md) |

Chaque fichier a deux parties, comme SAGA les a nommées : **`<marque>-rule`** (ce que la marque
fait, observé sur ses propres produits) et **`<marque>-<usage>`** (comment le reproduire chez nous,
avec du code et des valeurs).

## 3. Rendre l'écran moins plat : `skill-less-ai`

Un écran généré se reconnaît à ses surfaces : aplats ou dégradé violet, ombre grise partout.
La boîte à outils pour donner de la matière **avec une raison** :

- [less-ai/textures.md](less-ai/textures.md) — grainy, pixel et mesh gradients, images tramées
  (dithering), halftone, papier, verre cannelé, et les 22 fonds « moins plats » de SAGA ;
- [less-ai/text.md](less-ai/text.md) — blur-in, text scramble, word-by-word reveal ;
- [less-ai/scroll.md](less-ai/scroll.md) — parallax hero, stacking scroll cards, transitions de
  page, logo marquee, spotlight cursor, curseur personnalisé, logo de pied de page qui s'efface ;
- [less-ai/sound.md](less-ai/sound.md) — sons de clic, de survol, de bascule.

**Une seule richesse par écran.** Le chrome (barres, menus, champs) reste calme ; la matière va
sur *un* moment : un bandeau d'identité, une carte à partager, un hero. Un écran de travail où
l'on passe des minutes (dashboard, réglages, panier) garde des surfaces neutres : sa richesse,
c'est son contenu.

## 4. Les principes

- [principles.md](principles.md) — les 12 principes de l'animation (squash & stretch,
  anticipation, staging, pose to pose, follow through, ease in / ease out, arcs, secondary action,
  timing, exaggeration, solid drawing, appeal) et les lois de l'UX (Fitts et zones de clic,
  Hick, Miller, Postel, Jakob, fréquence d'usage, seuil de Doherty), chacun avec ce qu'il change
  concrètement dans une interface ;
- [glossary.md](glossary.md) — les termes de design que SAGA emploie dans ses demandes (kerning,
  optical centre, tabular numbers, layout shift, OKLCH, widow, safe area, stagger, affordance,
  combobox, interruptible animation, shared element transition…), avec la règle qui va avec.

## 5. Les skills qu'il fait travailler

Ce skill choisit ; d'autres exécutent. Les charger quand l'étape le demande, dans cet ordre :

1. **Identité** : `master-design` (pas de charte) ; sinon le skill d'UI du projet (`prelakay-ui` ici).
2. **Retirer le générique** : `charles-unslop` (audit des signes, direction, soustraction).
3. **Construire** : `frontend-design`, `design-taste-frontend` (landing), `impeccable`
   (`impeccable craft` / `audit`), `mobile-app-ui-design` (écran mobile), `ui-ux-pro-max`
   (palettes, paires de polices, types de graphiques), `data:build-dashboard` et `dataviz`
   (graphiques).
4. **Mouvement** : `emil-design-eng`, `charles-ux-animation`, `animate`, `choreograph`,
   `gestures`, `apple-design`, `vercel-react-view-transitions` ; `remove-animations` quand il y en a
   trop.
5. **Finir** : `charles-polish`, `break-ui` (états limites), `review-animations`,
   `web-design-guidelines` (accessibilité).

Composants utiles à nommer pendant le travail (à écrire dans le style du projet, sans copier
une bibliothèque) : `AnimateIn`, `StateButton` (Copier → Copié), `Sheet` (feuille du bas),
`CommandPalette` (⌘K), `FilterBar` (pastilles), `DataView` (Graphique · Liste · Cartes),
`Stepper` (étapes), `Skeleton`, `Marquee`, `SpotlightCard`, `ScrambleText`, `WordReveal`,
`StackCards`, `GrainSurface`, `PixelFade`.

## 6. Mise en page, typographie, composants

- [catalog/layout-typo.md](catalog/layout-typo.md) — une seule échelle d'espacement (8 · 16 · 24 px), grouper (8 dedans, 24 entre), une marge, padding égal, boutons de 48 px ; grille de bureau 1440 px en 12 colonnes de 82 px et gouttières de 24 px ; dix réglages de typographie ; les conseils pratiques ;
- [catalog/components.md](catalog/components.md) — dix navigations, onze boutons d'action, quatre états de bouton (chargeur puis coche, maintenir pour remplir, secousse sur erreur, grandir vers l'écran suivant), cinq heros, vingt effets de mouvement, et les bibliothèques à lire avant de traduire (Lenis, GSAP, React Bits, VengeanceUI, skiper-ui, orbkit, animata).

## 7. Choisir un composant avec l'utilisateur

Quand plusieurs motifs conviennent (hero, navigation, bouton, carte, transition), **demander lequel il préfère** avant de construire, en une liste courte, une ligne par candidat :

`[composant] · [comment il sera construit dans la pile du projet] · [niveau d'adaptation au projet : faible / moyen / fort]`

Exemple : `Push-down drawer · translation de <main> en CSS, liens fixes dessous · moyen (couleurs de la charte, translation réduite sur mobile)`.
Ne pas demander si l'utilisateur a déjà nommé le motif ou fourni une référence claire.

## 8. Vérifier avant de dire « fini »

- Captures en navigateur à 360-390 px et 1280-1440 px, **regardées** ; pas de défilement horizontal.
- `prefers-reduced-motion` : tout ce qui bouge a son repli immobile.
- Contraste 4,5:1 sur le texte, y compris sur une matière ou une photo.
- Espacement sur l'échelle 8 · 16 · 24 ; boutons de 48 px ; zones tactiles ≥ 44 px ; survol seulement sous `@media (hover:hover) and (pointer:fine)`.
- Le test du nom (§ 1) et une dernière soustraction : retirer un élément ; si rien ne casse, le laisser parti.
