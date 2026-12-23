# Les 20 principes (SAGA : « à appliquer dans mon projet »)

Chaque principe avec ce qu'il change concrètement dans une interface.

## Les 12 principes de l'animation (Disney, appliqués à l'UI)

1. **Squash & stretch** — un objet qui bouge garde son volume en se déformant. UI : un bouton
   appuyé se tasse (`scale(.96)`), une pastille qui atterrit s'écrase de 4 % puis revient. Discret,
   jamais sur du texte.
2. **Anticipation** — un petit mouvement prépare le grand. UI : une feuille recule de 2 px avant de
   monter ; une icône de téléchargement descend un peu avant de partir.
3. **Staging** — une seule chose à regarder à la fois. UI : un voile sur le fond quand une modale
   s'ouvre ; l'action principale est la plus contrastée ; rien d'autre ne bouge pendant ce temps.
4. **Pose to pose** — définir les états de départ et d'arrivée, laisser l'interpolation entre. UI :
   écrire les états (repos, survol, appui, chargement, succès, erreur) avant l'animation.
5. **Follow through & overlapping action** — les parties ne s'arrêtent pas toutes en même temps.
   UI : dans une liste qui entre, les éléments arrivent avec 30-50 ms d'écart (stagger) ; un tiroir
   s'arrête, son contenu finit 50 ms après.
6. **Ease in / ease out** — rien ne démarre ni ne s'arrête d'un coup. UI : ease-out pour ce qui
   entre (`cubic-bezier(.2,.8,.2,1)`), ease-in pour ce qui sort ; jamais `linear` sauf une
   progression ou un marquee.
7. **Arcs** — les mouvements naturels suivent des courbes. UI : un article « ajouté au panier »
   vole en arc vers l'icône du panier, pas en ligne droite.
8. **Secondary action** — un petit mouvement soutient l'action principale. UI : à la validation, le
   bouton passe au vert et sa coche se dessine ; le compteur du panier saute.
9. **Timing** — la durée donne le poids. UI : 80-150 ms pour un retour d'appui, 200-300 ms pour une
   feuille, 400-600 ms au plus pour un moment de réussite. Plus l'objet est grand, plus c'est long.
10. **Exaggeration** — pousser un peu pour être compris. UI : la secousse d'une erreur (±4 px) se
    voit ; un succès important peut avoir des confettis, une seule fois.
11. **Solid drawing** — volume et perspective cohérents. UI : une seule source de lumière pour
    toutes les ombres (en haut), ombres teintées de la couleur du fond, pas de gris pur.
12. **Appeal** — l'ensemble doit plaire. UI : formes simples, rayons cohérents (rayon intérieur =
    rayon extérieur − marge), un détail signature propre au produit.

## Les lois de l'UX

13. **Loi de Fitts** — le temps pour atteindre une cible dépend de sa taille et de sa distance.
    Les actions fréquentes sont grandes et proches du pouce (bas de l'écran sur mobile), les
    actions destructrices petites et loin.
14. **Zones de clic plus grandes** — 44 × 44 px au moins, même si le dessin est plus petit
    (pseudo-élément `::after` centré) ; deux zones ne se chevauchent jamais.
15. **Loi de Hick** — plus de choix = décision plus lente. Une action principale par écran ; les
    options rares dans « Plus » ; les filtres les plus utilisés d'abord.
16. **Loi de Miller** — on retient environ 7 éléments (± 2). Grouper par 3 à 5 (menus, étapes,
    numéros découpés : `4567 8901`).
17. **Loi de Postel** — tolérant avec ce qu'on reçoit, strict avec ce qu'on renvoie. Accepter
    « 50 90 12 34 », « +509… », espaces et tirets ; normaliser derrière ; ne jamais refuser un
    format lisible.
18. **Loi de Jakob** — les gens passent leur temps sur les autres sites. Reprendre les conventions
    (panier en haut à droite, logo vers l'accueil, croix pour fermer) ; innover sur le contenu,
    pas sur les gestes de base.
19. **Fréquence d'usage** — ce qu'on fait souvent doit coûter le moins : raccourci, première place,
    valeur par défaut mémorisée ; ce qu'on fait rarement peut demander un clic de plus.
20. **Seuil de Doherty** — en dessous de 400 ms, l'échange reste fluide. Répondre tout de suite à
    l'écran (mise à jour optimiste, squelette, état d'appui), même si le serveur prend plus de temps.

Et aussi, quand ils servent : proximité (ce qui est proche va ensemble), similarité, effet
Von Restorff (l'élément différent se remarque), position sérielle (début et fin retenus), règle
pic-fin (on retient le meilleur moment et la fin), effet Zeigarnik (une tâche inachevée appelle),
gradient d'objectif (on accélère près du but : barre de progression), loi de Tesler (la complexité
ne disparaît pas, quelqu'un la porte : que ce soit le produit), divulgation progressive.

## Les 10 conseils d'UX de SAGA (1er déc. 2026)

Une réussite se confirme par une **pulsation** du bouton ; un élément **grandit** au lieu d'être remplacé ; les icônes
s'enchaînent avec un **léger flou** ; **élastique** en bas des pages ; apparitions **au masque** ; **un seul point
focal** ; **plus c'est fréquent, moins ça bouge** ; **Fitts** (cibles ≥ 44 px, action principale près du pouce) ;
**Hick** (peu de choix visibles, recherche au-delà de 7) ; **Doherty** (répondre en moins de 400 ms). Détail et
valeurs : skill du projet (ici `prelakay-ui` § 7).
