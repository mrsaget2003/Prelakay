# skill-less-ai — défilement, pages, curseur

Pour les **landing pages et pages vitrines**. Dans une app ou un dashboard, seules les
transitions de page restent ; le reste distrait d'une tâche.

## Parallax hero
L'image du hero défile plus lentement que le texte. CSS seul (Chrome, Edge, Safari 26+) :
```css
@supports (animation-timeline: scroll()) {
  .hero-img { animation: px linear both; animation-timeline: scroll(root); animation-range: 0 100vh }
  @keyframes px { to { transform: translateY(18%) scale(1.06) } }
}
@media (prefers-reduced-motion: reduce) { .hero-img { animation: none } }
```
Un seul plan en parallaxe ; jamais sur mobile si ça saccade (tester sur un vrai téléphone).

## Stacking scroll cards
Les cartes se collent en haut et s'empilent pendant le défilement.
```css
.stack > li { position: sticky; top: calc(80px + var(--i) * 16px); }
/* chaque carte : style="--i: 0", "--i: 1"… ; la précédente se tasse : */
@supports (animation-timeline: view()) {
  .stack > li { animation: tuck linear both; animation-timeline: view(); animation-range: exit 0% exit 60% }
  @keyframes tuck { to { transform: scale(.94); filter: brightness(.9) } }
}
```
3 à 5 cartes, chacune une idée (étapes, avantages).

## Page transitions
View Transitions : `document.startViewTransition(() => router.push(url))`, ou les helpers de
React / Next. Fondu croisé de 150-200 ms pour la page ; **élément partagé** pour ce qui se
retrouve des deux côtés (`view-transition-name: produit-42` sur la photo de la carte et sur le
bandeau de la fiche). Repli immédiat sous `prefers-reduced-motion`.

## Logo marquee
Bande de logos qui défile en boucle — **seulement des logos réels** (clients, partenaires, presse).
```css
.marquee { overflow: hidden; mask: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent) }
.marquee ul { display: flex; gap: 48px; width: max-content; animation: mq 30s linear infinite }
@keyframes mq { to { transform: translateX(-50%) } }   /* la liste est dupliquée une fois */
.marquee:hover ul { animation-play-state: paused }
@media (prefers-reduced-motion: reduce) { .marquee ul { animation: none; flex-wrap: wrap } }
```
Logos en niveaux de gris seulement si ce sont des preuves ; un logo qu'on doit reconnaître (paiement, réseau) garde ses couleurs.

## Spotlight cursor
Une lueur douce suit la souris sur une grille de cartes (bureau seulement).
```css
.spot { background: radial-gradient(240px circle at var(--mx) var(--my), rgb(var(--accent-300) / .14), transparent 70%) }
```
```js
el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`); el.style.setProperty("--my", `${e.clientY - r.top}px`); });
```
Sous `@media (hover: hover) and (pointer: fine)` uniquement.

## Custom cursor
Rarement justifié. Si oui (portfolio, page d'art) : un point de 8 px qui suit en ressort, qui
grandit sur les liens ; **le curseur système reste** pour les champs et le texte ; désactivé au
toucher et sous mouvement réduit.

## Fade-out logo footer
Le pied de page porte un très grand logo (ou nom) qui s'efface vers le bas :
```css
.foot-mark { font-size: clamp(80px, 18vw, 260px); line-height: .8; color: var(--accent-500);
  -webkit-mask: linear-gradient(#000 30%, transparent); mask: linear-gradient(#000 30%, transparent);
  opacity: .18; user-select: none }
```
`aria-hidden="true"` : le nom est déjà lisible ailleurs.
