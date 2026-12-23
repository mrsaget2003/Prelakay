# Framer — micro-interactions

## framer-rule
- **Chaque contrôle répond** au survol, à l'appui, au focus, au chargement, au succès.
- **Les états se transforment** au lieu de se remplacer (le texte du bouton glisse, l'icône se morphe).
- **Le mouvement a un poids** : ressorts, légère inertie, rien de linéaire.

## framer-micro (le reproduire)
- Survol (souris seulement) : fond ou ombre qui change en 150 ms ; jamais `scale` sur une carte entière.
- Appui : `scale(.96)` sur les petits contrôles (jamais sous .95), changement de fond sur les rangées larges.
- Bouton à états : « Copier » → « Copié » (le texte monte, l'icône devient une coche) pendant 2 s.
- Bascule : le pouce glisse en ressort, la piste change de couleur en 150 ms ; un son discret
  possible (`../less-ai/sound.md`).
- Chiffre qui change : il roule (`@number-flow/react`) au lieu de sauter.
- Focus clavier : anneau visible de la couleur d'accent (`:focus-visible`, 2 px + 2 px d'écart).
- Action en cours : le bouton garde sa largeur, un petit indicateur remplace l'icône.
