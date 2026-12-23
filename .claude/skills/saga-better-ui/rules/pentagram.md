# Pentagram — typographie

## pentagram-rule
- **Une idée typographique par projet**, poussée jusqu'au bout (une très grande taille, un
  contraste serif / sans, une capitale gravée), plutôt que dix petites.
- **L'échelle fait la hiérarchie** : de grands écarts de taille, peu de graisses.
- **La grille se sent dans le texte** : marges, colonnes, alignements réguliers.
- Le mot est une image : un titre peut porter toute la page s'il dit quelque chose.

## pentagram-typo (le reproduire)
- Deux familles au plus : une de titre (le caractère), une d'interface (la lisibilité). La police
  de titre apparaît **une** fois par écran en grand.
- Échelle : 12 · 14 · 16 · 20 · 28 · 40 · 64 (rapport ≈ 1,4). Graisses 400-500, 600 rare, jamais 800-900.
- Interligne 1,5 pour le texte, 1,1-1,2 pour les titres ; approche négative seulement au-delà de
  32 px (`letter-spacing: -0.02em`).
- Ligne de 45 à 75 caractères (`max-width: 65ch`) ; `text-wrap: balance` sur les titres,
  `text-wrap: pretty` sur les paragraphes (pas de veuve).
- Chiffres tabulaires dans les montants et les tableaux.
- Majuscules espacées seulement si l'objet emprunté en porte (étiquette tamponnée, billet).
