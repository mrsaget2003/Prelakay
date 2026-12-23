# Stripe — landing page

## stripe-rule
- **Le produit est montré, pas décrit** : vraie interface, vrai code, vrais chiffres.
- **Un fond vivant mais maîtrisé** (dégradé en mouvement lent) derrière un hero sobre.
- **Grille rigoureuse**, lignes de construction parfois visibles, alignements exacts.
- **Texte précis** ; les preuves sont chiffrées et vérifiables.
- Les sections alternent explication et démonstration ; un seul appel à l'action par écran.

## stripe-landing (le reproduire)
- Hero : un titre qui dit ce que fait le produit avec ses propres mots, une phrase, **un** bouton
  principal (au plus un secondaire) et une vraie capture du produit.
- Fond : mesh gradient dans la palette du projet (`../less-ai/textures.md`), animé très lentement
  si besoin (≥ 12 s, arrêté sous `prefers-reduced-motion`).
- Logos clients en marquee seulement s'ils sont **réels**. Aucun compteur inventé.
- Chaque section : un titre, une phrase, une démonstration (capture, mini-interface, schéma).
- Tarifs : prix normal barré au-dessus du prix payé (effet d'ancrage) quand c'est la règle du produit.
