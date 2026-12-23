# Catalogues de composants (Marc, 20 déc. 2026 — `prompt-temp.txt`)

Des candidats, pas une liste à tout poser. Avant d'en choisir un, proposer 2 à 4 options à Marc :
`[composant] · [comment il sera construit] · [adaptation à Prelakay : faible / moyen / fort]` (voir `prelakay-ui` § 12).
Tout se construit **sans shadcn ni Tailwind**, avec nos tokens, `motion` (installé) ou du CSS ; mouvement réduit = état fixe utile.

## Navigations

| Motif | Ce qu'il fait | Construction | Mobile |
|---|---|---|---|
| Morphing navigation | le bouton se déforme en menu, l'image d'aperçu entre ; un clic sur un lien déforme de nouveau avec une autre image | `motion` `layoutId` sur la coque, crossfade de l'image | une colonne, image réduite |
| **Top morphing** (approuvé) | reste en haut, grandit en carte centrée avec un léger rebond | `transform` + `opacity`, ressort court | idem, sans pousser la page |
| Layered drawer | le menu descend en plusieurs couches de couleur, l'une après l'autre (lagon 300 → 500 → 900) | 3 calques `clip-path`, décalage 60 ms | 2 couches |
| Right side drawer | le menu vient de droite et pousse le site, comme s'il était dessous | translation de la page + du tiroir | tiroir seul, sans pousser |
| Bottom morphing | barre en bas qui grandit en menu | même coque que le top morphing, ancrée en bas | **le plus adapté au pouce** |
| Serif side drawer | un tiroir sort du bouton, liens en Fraunces | `clip-path` depuis l'origine du bouton | idem |
| Diagonal full screen | la page et le menu glissent en diagonale | `transform: translate + rotate` léger | désactivé (trop de mouvement) |
| Minimal top morph | une petite pilule en haut s'étire en menu | coque squircle qui s'élargit | idem |
| Page drop | toute la page descend, les autres pages apparaissent au-dessus | translation de la page + liste de pages en cartes | à éviter |
| Push-down drawer (favori de Marc) | toute la page descend et révèle les liens dessous | translation de `main`, liens fixes dessous | translation réduite |

## Boutons d'action (« qui ne font pas IA »)

Fast forward · Liquid arrow · Bouncy · Pixel dissolve · Arrow reveal · Slide swap · Arrow shift · Rollover (le texte roule vers le haut) · Liquid glass · Viewfinder (coins de visée au survol) · Dock (grossissement façon dock).
Règles : un seul bouton animé par écran (le principal) ; l'effet au survol (souris) et à l'appui, jamais en boucle ; le libellé dit l'action et le chiffre (« Ouvrir mon store », « Payer 4 250 HTG ») ; 48 px de haut, plus grand sur la landing.

## Heros premium

| Motif | Idée | Prudence |
|---|---|---|
| Dot matrix reveal | une grille de points lumineux se resserre en vraie capture du produit | canvas léger ; image fixe sur mobile |
| Liquid distortion | le curseur étire une photo comme un liquide, qui revient en place | shader : chargé à la demande, désactivé au toucher |
| Particles morph | chaque projet est une sculpture de particules qui éclate et se reforme au défilement | lourd : réservé au bureau, jamais au premier écran mobile |
| Rift transitions | au défilement, la section se fend en fines bandes de pixels vers la suivante | une seule transition par page |
| Floral scramble | des éléments (ici : produits, épingles de store) devant et derrière le titre s'écartent du curseur | remplacer les fleurs par des objets de Prelakay |

## VengeanceUI (à traduire, jamais installer par `npx shadcn`)

Animated button (reflet) · Animated number · Gooey text reveal · Tap reveal · Model viewer · Perspective carousel · Scroll dissolve reveal (R3F) · Interactive particles · Agent bento grid · **Expandable bento grid** (Marc la veut pour l'ouverture d'une fiche produit dans le PWA : la carte s'étire depuis sa place) · Staggered grid · Testimonials card (seulement avec de vrais avis) · Research bento · Pricing section (prix qui roulent, bascule mensuel / annuel — plans des stores) · Pricing tiers · Elastic stack · Stacked logos (seulement de vrais partenaires) · FAQ accordion · Spotlight navbar · Gooey search · Animated footer · Folder preview · Animated tooltip · Twisting ribbon.
Avant d'en adapter un : lire son code source, garder l'idée, réécrire en CSS / `motion`, vérifier le poids (rien de lourd au premier écran).

## Galeries à regarder pour s'inspirer

Heros : superhero.io · Pages de prix : pricingpages.design · Navigations : navbar.gallery · Appels à l'action : cta.gallery · Pieds de page : footer.design/browse.
S'en inspirer pour la composition ; ne jamais copier un texte, un logo ni un effet signature.
