# Chiffres et graphiques

## Tuiles de chiffres (`VzTile`)
- La **1re tuile = l'indicateur capital**, plus grande et plus large ; les autres en dessous ou à côté.
- **Chaque chiffre est comparé** : flèche + % + « vs les 7 jours d'avant » (`vs`, `compare`). Un chiffre sans
  comparaison doit dire pourquoi il compte.
- Titres en clair (« Vos ventes des 7 derniers jours », « Visites qui finissent au panier »).
- **Pas de** dégradé, de tuile sombre, d'icône décorative ni de courbe miniature dans une tuile.
- Chiffres en **largeur fixe** (`tnum`) ; un format partout (`formatHTG`, `formatCount`, espaces fines).
- Montants : devise à part, plus petite (« 239 850 HTG ») ; un grand montant passe par `FitText` (il rapetisse,
  il ne casse jamais).
- Plan qui ne couvre pas une période : l'option est verrouillée (cadenas) et mène aux Plans ; jamais cachée.

## Graphiques (Nivo, `components/charts/vz.tsx`)
- **Un graphique principal** par onglet ; une couleur d'accent ; « aujourd'hui en couleur », le reste en gris.
- Palette des graphiques de la charte : `--vz-a` lagon-500, `--vz-1` `#2a78d6`, `--vz-2` `#eb6834`, `--vz-3`
  `#1baf7a`, `--vz-4` `#eda100`, `--vz-mute` neutral-300 — vert et ambre jamais seuls porteurs d'information.
- Axes lisibles (pas d'étiquettes qui se chevauchent), légende courte, infobulle `VzTooltip`.
- Pas de pointillés décoratifs, pas d'animation qui tourne en boucle.
- La carte des ventes : Google Maps avec la clé, sinon le plan dessiné ; jamais une carte vide.

## IA et chiffres
- L'IA **ne calcule pas** : les ratios (panier moyen, part volume / prix, trésorerie bloquée…) sont calculés dans un
  module pur (`lib/ai/accountant.ts › keyRatios`, `kpisOf`) et affichés tels quels ; l'IA les **interprète**.
- L'IA ne connaît que les **faits du dashboard** (`lib/ai/facts.ts`, `digestFacts`) ; hors sujet = refus.
- Toujours dire d'où vient un texte : « Rédigé par l'IA » ou « Calculé sur vos chiffres ».
