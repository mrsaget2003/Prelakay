# Linear — UI d'outil de travail

## linear-rule
- **Densité calme** : beaucoup d'information, peu de bruit. Lignes de 36-40 px, texte 13-14 px,
  une couleur d'accent, du gris pour le reste.
- **Le clavier d'abord** : palette ⌘K pour tout, raccourcis affichés, `j` / `k` dans les listes,
  `Esc` ferme.
- **Statuts en pastilles** : un point de couleur et le mot, jamais un gros badge coloré.
- **Actions au survol** de la ligne, pas en permanence ; la ligne est cliquable en entier.
- **Optimiste** : l'écran change tout de suite, le serveur suit.
- **Pas de décoration** : pas d'ombre lourde, pas de dégradé de fond, des bordures de 1 px.

## linear-ui-design (le reproduire)
- Rayons petits (6-8 px) pour un outil exact ; une bordure **ou** une ombre par surface, pas les deux.
- Pastille de statut : point de 8 px, `gap: 6px`, couleur + texte (jamais la couleur seule).
- Palette ⌘K (`cmdk`) : groupes Actions, Pages, Récents ; ouverte au clavier, sans souris.
- Barre latérale réductible en icônes (Ctrl/⌘ + B), état mémorisé.
- Chiffres en `font-variant-numeric: tabular-nums`, alignés à droite.
- Vide = une phrase et l'action qui le remplit ; pas d'illustration géante dans un outil.
