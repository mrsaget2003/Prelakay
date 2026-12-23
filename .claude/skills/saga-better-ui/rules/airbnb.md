# Airbnb — recherche et filtres

## airbnb-rule
- **La recherche est une conversation en trois questions** (où, quand, qui), pas un champ fourre-tout.
- **Les filtres sont visibles** en pastilles au-dessus des résultats, les plus utilisés d'abord.
- **Le résultat change pendant qu'on règle** : le bouton dit combien de résultats on va voir.
- **La photo d'abord** ; prix, note et distance juste dessous.
- **Carte et liste liées** : survoler une carte met son repère en avant, et inversement.
- **Jamais de page blanche** : sans résultat, on propose d'élargir.

## airbnb-search (le reproduire)
- Écran de recherche jamais vide : recherches récentes, populaires, suggestions.
- Saisie temporisée (200-300 ms) ; suggestions groupées par type, mot tapé surligné.
- Recherche insensible aux accents ; les résultats qui contiennent tous les mots d'abord.

## airbnb-filter (le reproduire)
- Pastilles `aria-pressed`, défilement horizontal au doigt sur mobile (pas de retour à la ligne).
- Filtres avancés dans une feuille du bas (mobile) ou une modale (bureau), avec
  « Afficher N résultats » qui se met à jour et « Tout effacer ».
- L'état des filtres vit dans l'adresse (`?prix=…`) : un lien partagé garde les filtres.
- Zéro résultat : dire quel filtre retirer, avec le bouton pour le faire.
