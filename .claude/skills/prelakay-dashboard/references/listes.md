# Listes : recherche, tri, filtre, vue

## Recherche
- **Filtre pendant la saisie** (pas de bouton, pas d'Entrée obligatoire), sans accents ni casse, tous les mots.
- **Auto-complétion** des noms connus et **« Vouliez-vous dire… ? »** avec le nom le plus proche (`lib/ui/fuzzy.ts`,
  `SearchSuggest`).
- Le nombre de résultats à côté (« 10 commandes »), en `cap tnum`.
- Placeholder = ce qu'on peut chercher (« N° de commande, acheteur ou produit »), jamais « Rechercher… ».
- Champ en squircle, **sans bordure** (fond `rgb(5 42 46 / .055)`), filet lagon au focus ; ≤ 480-560 px de large.

## Tri
- **Un seul contrôle pour le critère et le sens** (`SortMenu` : critère + bouton Croissant / Décroissant).
- Dates : « Récentes / Anciennes » (`DateSort`, `lib/format.ts › byFrDate`, gère « il y a 2 j »).
- Le tri par défaut est le plus utile pour la tâche : urgence (stock), plus récentes (commandes), ventes (produits).
- Un tri n'efface pas la recherche ni le filtre.

## Filtres
- **Onglets en pastilles** pour l'état principal (Toutes · À préparer · Prêtes…), avec **compteur** ; l'onglet
  « Toutes » n'a pas de compteur.
- Les **cartes de chiffres du haut filtrent aussi** (même état que l'onglet ; recliquer = « Toutes »).
- Filtres secondaires en pastilles (`.seg`) : piste grise, option choisie en blanc ; défilent au doigt sur mobile.
- `?tab=` dans l'adresse pour arriver filtré depuis une autre page (« À faire » de l'accueil).
- Filtre vide = phrase + action (« Aucune commande ici. Les nouvelles commandes apparaissent dans « À préparer ». »).

## Vues
- **Graphique · Liste · Cartes** pour les pages de chiffres (`DataBar` : une barre par page, qui change tous les
  graphiques et listes de la page ; en Graphique, le tableau reste lu par les lecteurs d'écran).
- **Liste · Grille** pour les catalogues (Produits).
- La vue est **mémorisée par page** (navigateur), jamais remise à zéro.
- Sur mobile, un tableau devient des **cartes à 2 colonnes** (libellé / valeur), jamais un défilement horizontal.

## Lignes
- Groupées **par jour** (« 6 nov. 2026 · 3 ») quand le temps compte.
- **Filet lagon à gauche** sur ce qui attend une action ; échéance en ambre.
- Une action principale par ligne, alignée à droite ; le reste dans le détail.
- Statut = **point squircle de 8 px + le mot** (`OST`, `PST`, `DTag`) ; couleur jamais seule porteuse du sens.
- Photo du produit en miniature (`productImage`), sinon la tuile `Ph` (icône sur dégradé).
- Pagination au-delà d'environ 15 lignes ; « Voir plus » sur mobile.

## Export
- `ExportMenu` : **Imprimer · PDF · CSV · Excel** là où on lit la liste (pas de Word) ; le bon de préparation en PDF.
- Le code de retrait n'est **jamais** imprimé. Les PDF : logo complet, A5 à hauteur ajustée, lisibles en noir et blanc.
- Les réponses de l'IA (assistant, Comptable IA) : **Copier (en Markdown) · .md · PDF**. L'assistant ne s'excuse pas en
  silence : quota atteint → achat d'un pack ; erreur → « Réessayer » avec la question gardée.
