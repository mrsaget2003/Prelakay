# Duolingo — onboarding

## duolingo-rule
- **Une décision par écran.** Jamais un formulaire de 12 champs : une question, une réponse, suivant.
- **On fait avant de s'inscrire** : la valeur arrive avant le compte (on essaie, puis on sauvegarde).
- **La progression se voit** (barre en haut) et **chaque étape franchie se fête** un peu :
  son, couleur, petit saut. La fin est un moment, pas un « Merci » gris.
- **Choisir plutôt que taper** : grandes cartes illustrées, une réponse touchée suffit.
- **Ton humain** : on parle à quelqu'un, phrases courtes, aucun jargon.
- On peut **revenir** sans perdre ce qu'on a saisi.

## duolingo-onboarding (le reproduire)
- 3 à 5 étapes, une idée chacune ; barre segmentée, `role="progressbar"` avec `aria-valuenow`.
- Bouton principal **en bas** (zone du pouce), pleine largeur sur mobile, libellé verbe + objet.
- Erreur sous le champ, quand on tente de continuer (pas pendant la frappe) ; courte secousse
  (`translateX` ±4 px, 3 fois, 300 ms) sur le message.
- Glissement entre étapes selon le sens : suivant = entre par la droite, retour = par la gauche.
- Dernier écran : un récapitulatif où chaque ligne a « Modifier », puis la récompense
  (illustration, ce qui est gagné, prochaine action).
- Ce qui n'est pas obligatoire se propose **après** (« Plus tard »), jamais dans le chemin.
