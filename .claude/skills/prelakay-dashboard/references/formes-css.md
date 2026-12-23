# Formes, couleurs, icônes, CSS

## Le squircle (Marc, 27-28 nov. 2026)
- **Partout** : cartes (20-24 px), boutons et champs (10 px, `--radius-sm`), pistes de tri et d'onglets (12 px) et
  leurs options (9 px = rayon de la piste − sa marge), pastilles de filtre et puces (10 px), groupes d'export,
  **boutons-icônes** (30 %), **points de statut** (32 %).
- Toujours `border-radius` **suivi de** `corner-shape: squircle` (repli automatique sur l'arrondi classique).
- **Restent ronds** (`corner-shape: round`) : seulement les **compteurs**, les **avatars** (et photos rondes de
  store) et les **barres de progression**. Cases radio, interrupteurs, pastilles de couleur et point « vous êtes
  ici » de la carte sont aussi en squircle (Marc, 28 nov. 2026).
- Un bouton squircle dans un champ en pilule « casse » l'interface : même forme pour tout ce qui est sur une ligne.

## Champs
- **Sans bordure par défaut** : fond `rgb(5 42 46 / .055)`, un peu plus foncé au survol ; au focus fond blanc +
  filet lagon ; en erreur filet rouge + message sous le champ (`FieldErr`) et courte secousse après envoi.
- Libellé au-dessus (jamais le placeholder seul) ; listes Prelakay (`Select`) au lieu des `<select>` natifs.

## Couleurs
- Surfaces de travail **neutres** ; la couleur vit dans les **repères** : page active, filet de ce qui attend,
  points de statut, indicateur capital, puces d'icônes.
- Lagon (500 / 700 / 900 / 100 / 300) pour l'identité ; or `#f6e7b4` réservé à Prelakay+ et aux Coins ; rouge
  seulement pour l'erreur et l'épuisé ; ambre pour l'échéance proche.
- Matières (`.mat-mesh`, `.mat-grain`, `.mat-pixel`) : **une** surface d'identité par écran (carte Disponible, bandeau
  du profil), jamais derrière un tableau.

## Icônes et images
- Icônes d'interface : Font Awesome via `Fi` / `DataIcon`, une taille par contexte.
- **Icônes 3D** : pack 3dicons « dynamic color » de Marc servi directement depuis `public/illustrations/3D_Icon_dynamic/` par
  `ic3(nom, vue)` — **3D dans les grandes cartes**, **vue de face dans les petites tuiles et dans le PWA** ; jamais
  copiées, déplacées ni retouchées ; toujours par `next/image`.
- Écrans vides et pages creuses : illustrations Storyset « Bro » (`Illus`), une par écran.

## Mouvement
- Entrées 150 ms ease-out, sorties ~20 % plus courtes, appui `scale(.97)`, menus depuis `.95` et leur coin ;
  survol seulement sous `@media (hover:hover) and (pointer:fine)` ; `prefers-reduced-motion` = immobile.
- Rien ne tourne en boucle (sauf le squelette de chargement et les points « l'assistant écrit »).

## CSS : conventions du dépôt
- Styles dans `app/proto-next.css`, **ajoutés en blocs datés et commentés** à la fin ; pas de Tailwind.
- **Chercher la classe avant de la créer** (`grep -n "\.ma-classe" app/*.css`) : des collisions ont déjà cassé des
  écrans (`.g2` → `.fg2`).
- `body.seller .sc-main .panel` impose une marge et un padding : les grilles de cartes et les panneaux sans marge
  doivent la surcharger explicitement.
- Gris de la charte seulement : neutral-100, 300, 500, 700, 900 (les 50 / 200 / 600 / 800 n'existent pas).
- Vérifier `scrollWidth == largeur d'écran` à 390 et 1440 px (script de captures).
