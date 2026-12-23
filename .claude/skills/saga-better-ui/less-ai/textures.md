# skill-less-ai — matières et fonds

Règle d'or : **une matière a une raison** (elle dit le monde du produit, ou elle corrige un
problème nommé, comme un dégradé qui fait des bandes). Une seule matière forte par écran, sur une
surface d'ambiance (bandeau d'identité, carte à partager, hero), jamais sur un écran de travail
entier. Toujours dans la palette du projet ; le texte posé dessus garde 4,5:1.

Le motif commun : la surface prend `position: relative; isolation: isolate; overflow: hidden` et
les calques passent dessous en `::before` / `::after` avec `z-index: -1`.

## Mesh gradient
Plusieurs `radial-gradient` superposés sur une base sombre ; chaque tache a une position et une
taille différentes, jamais centrée.
```css
.mesh { background:
  radial-gradient(55% 90% at 92% -10%, rgb(var(--accent-300) / .30), transparent 60%),
  radial-gradient(60% 120% at -6% 112%, rgb(var(--accent-500) / .9), transparent 62%),
  radial-gradient(46% 80% at 62% 125%, rgb(var(--accent-700) / .95), transparent 70%),
  linear-gradient(160deg, var(--accent-900), var(--accent-950)); }
```
Animé (landing seulement) : déplacer les positions par `@property --x` sur 12-20 s, en pause sous
`prefers-reduced-motion`.

## Grainy gradient
Un bruit SVG (`feTurbulence`) en surimpression casse les bandes et donne une matière de papier photo.
```css
.grain::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  opacity: .3; mix-blend-mode: soft-light;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E") 0 0 / 160px 160px; }
```
Opacité 0,2 à 0,35 ; `soft-light` sur fond sombre, `multiply` sur fond clair.

## Pixel gradient (fondu tramé en carrés)
Un vrai fondu en pixels n'est pas une grille régulière : des carrés **de plus en plus rares**
vers le bord qui s'efface (tramage). Le générer une fois en SVG (graine fixe), puis le poser en fond.
```js
// node : écrit un SVG 24 × 18 cases de 12 px, densité qui monte vers la droite
let seed = 11; const r = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const out = [];
for (let y = 0; y < 18; y++) for (let x = 0; x < 24; x++) {
  const d = Math.pow(x / 23, 1.7);
  if (r() < d) out.push(`<rect x="${x*12}" y="${y*12}" width="10" height="10" fill-opacity="${(0.08 + 0.26*d).toFixed(2)}"/>`);
}
// <svg xmlns=… width="288" height="216" fill="#ACCENT_CLAIR">…</svg>
```
```css
.pixel::after { content: ""; position: absolute; top: 0; right: 0; bottom: 0; width: min(46%, 288px);
  z-index: -1; pointer-events: none; background: url(/pattern/pixel-fade.svg) right top / 288px 216px repeat-y; }
```
Une grille régulière masquée par un dégradé (`mask: conic-gradient(…) 0 0 / 12px 12px`) donne
un quadrillage « tech » : à éviter, ce n'est pas un fondu.

## Dithered images (images tramées)
Photo réduite à 2-4 couleurs de la palette par tramage (Floyd-Steinberg, Bayer). Préparer
l'image hors ligne (script `sharp` + tramage, ou outil en ligne), servir un PNG à palette.
Usage : bandeau éditorial, page « À propos ». Jamais sur une photo de produit.

## Halftone
Trame de points dont la taille suit la luminosité :
```css
.halftone { background: radial-gradient(circle at center, var(--ink) 34%, transparent 36%) 0 0 / 8px 8px;
  -webkit-mask: linear-gradient(135deg, #000, transparent 75%); mask: linear-gradient(135deg, #000, transparent 75%); }
```
Sur une couleur douce ou une photo, pour la structure ; jamais derrière du texte.

## Paper texture
Image de papier (scan, 512 px, en `multiply` à 0,4-0,6) ou bruit SVG à basse fréquence
(`baseFrequency='.04'`) + grain fin. Pour un monde artisanal, éditorial, une facture, une lettre.

## Fluted glass (verre cannelé)
Bandes verticales qui réfractent ce qui est derrière :
```css
.fluted { backdrop-filter: blur(6px);
  background: repeating-linear-gradient(90deg, rgb(255 255 255 / .10) 0 2px, transparent 2px 14px, rgb(0 0 0 / .06) 14px 16px); }
```
Seulement s'il y a **quelque chose de contrasté derrière** (photo, forme colorée) ; sinon ce
n'est qu'un tissu rayé.

## Les fonds « moins plats » (liste de SAGA, 22 fonds)
À choisir selon le monde du produit, jamais par effet de mode :

| Fond | Pour quel monde |
|---|---|
| Felt texture (feutre) | doux, artisanal, enfance |
| Fluted glass | premium, architecture, salle de bain, vitrine |
| Thermal gradients | énergie, santé, données de chaleur |
| Water ripples | eau, mer, calme, bien-être |
| Speckled graphite | outils, carnet, technique |
| Single-hue landscapes | voyage, lieu, ambiance d'une ville |
| Blueprint grids | construction, ingénierie, plans |
| Halftone | presse, éditorial, rétro |
| Grainy gradients | photo, chaleur, tout dégradé qui fait des bandes |
| Grass texture | nature, sport, jardin |
| Dithered images | éditorial, rétro-informatique, héritage |
| Paper texture | lettre, facture, journal, artisanat |
| Contour lines | terrain, carte, itinéraire, données |
| Cloud sky | légèreté, rêve, voyage |
| Pixel mosaics | jeu, numérique, transition douce vers un bord |
| Lens distortion | optique, photo, focus sur un objet |
| Stippled gradients | gravure, illustration, luxe discret |
| Square-dot grids | outil de création, canevas, design |
| Blurred photos | ambiance d'un lieu sans détails |
| Iridescent shapes | cosmétique, nouveauté — avec prudence (vite « IA ») |
| Impressionist paintings | culture, art, éditorial |
| ASCII et pixels | développeurs, terminal, rétro |

Contrôle final : à la taille réelle, ce fond pourrait-il sortir d'un pack de templates ? Si oui,
changer d'idée.
