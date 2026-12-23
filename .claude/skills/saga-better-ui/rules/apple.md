# Apple — animation

## apple-rule (ce qu'Apple fait sur ses propres produits)
- **Le mouvement répond, il ne décore pas.** Une chose bouge parce qu'on l'a touchée ou parce
  qu'elle change d'état. Rien ne tourne en boucle sur un écran au repos.
- **Continuité spatiale** : un élément ne disparaît pas pour réapparaître ailleurs ; il se
  déplace, grandit, se replie vers l'endroit d'où il vient (une carte s'ouvre en page, une feuille
  redescend vers son bouton).
- **Interruptible** : on peut reprendre un geste au milieu de son animation ; le mouvement repart
  de là où il est, jamais du début.
- **Ressorts** pour ce qui suit le doigt ; courbes douces pour le reste.
- **Mouvement réduit** respecté partout : l'état final s'affiche directement.
- Des durées courtes : l'interface ne fait jamais attendre son animation.

## apple-animation (le reproduire)
| Moment | Valeur de départ |
|---|---|
| Appui | `scale(.96)` en 80 ms, retour en 200 ms, ease-out |
| Entrée d'un élément | opacité 0 → 1 + `translateY(6px → 0)`, 150-200 ms, `cubic-bezier(.2,.8,.2,1)` |
| Sortie | ~20 % plus courte que l'entrée, ease-in |
| Feuille / modale | depuis son bouton (`transform-origin` au point d'attache), 240-300 ms |
| Suivi du doigt | ressort (`motion` : `type: "spring", stiffness: 400, damping: 34`) |

```css
@keyframes enter { from { opacity: 0; transform: translateY(6px) } }
.enter { animation: enter 180ms cubic-bezier(.2,.8,.2,1) both }
@media (prefers-reduced-motion: reduce) { .enter { animation: none } }
```

- Navigation : `document.startViewTransition()` (ou les View Transitions de React / Next) avec un
  élément partagé (`view-transition-name`) : la photo d'une carte devient le bandeau de la page.
- N'animer que `transform` et `opacity` ; jamais `width`, `height`, `top`, `left`.
- À éviter : rebond sur tout, fondu de chaque section au défilement, spinner sur une page entière.
