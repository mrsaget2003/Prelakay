# Termes de design (pour comprendre les demandes de SAGA)

SAGA : « des termes que j'aimerais que tu utilises, qui te permettront de bien comprendre mes
prompts ». Chaque terme avec la règle qui va avec.

| Terme | Ce que c'est | La règle |
|---|---|---|
| **Kerning** | espace entre deux lettres précises (AV, To) | laisser la police le gérer ; corriger à la main seulement un logo ou un très grand titre |
| **Tracking** | espace uniforme sur tout un mot | négatif (−1 à −2 %) au-delà de 32 px ; positif seulement sur de petites majuscules |
| **Leading** | interligne | 1,4-1,6 pour le texte, 1,1-1,25 pour les titres |
| **x-height** | hauteur des minuscules | à taille égale, une police à grande x-height paraît plus grande : choisir les tailles à l'œil |
| **Line length** | longueur d'une ligne | 45 à 75 caractères (`max-width: 65ch`) |
| **Widow** | mot seul en fin de paragraphe ou de titre | `text-wrap: balance` (titres), `text-wrap: pretty` (paragraphes) |
| **Optical centre** | centre perçu, un peu au-dessus et selon la forme | une icône triangle (lecture) se décale de 1-2 px vers la droite ; un bloc « centré » remonte un peu |
| **Tabular numbers** | chiffres de même largeur | `font-variant-numeric: tabular-nums` pour les montants, compteurs, tableaux |
| **Layout shift** | contenu qui saute pendant le chargement | réserver la place (taille d'image, hauteur de graphique, squelette) |
| **Optimistic update** | l'écran change avant la réponse du serveur | revenir en arrière avec un message si le serveur refuse |
| **Touch target** | zone qu'on peut toucher | 44 × 44 px minimum |
| **Safe area** | zone hors encoche et barre du téléphone | `env(safe-area-inset-bottom)` sous une barre fixe |
| **Stagger** | décalage entre des éléments qui entrent | 30-60 ms, au plus 6-8 éléments animés |
| **Origin-aware animation** | l'animation part de l'élément qui l'a déclenchée | menu depuis son bouton (`transform-origin`), feuille depuis le bas |
| **Interruptible animation** | on peut reprendre en cours de route | transitions CSS ou ressorts, pas de keyframes figées pour ce qui suit le doigt |
| **Shared element transition** | un même élément d'une page à l'autre | `view-transition-name` identique des deux côtés |
| **OKLCH** | espace de couleur à luminosité perçue régulière | construire les rampes (100 → 900) en OKLCH : des pas égaux à l'œil |
| **Affordance** | ce qui dit qu'un élément est actionnable | un bouton ressemble à un bouton ; un lien se distingue du texte sans la couleur seule |
| **Combobox** | champ + liste de propositions | rôle `combobox`, flèches, Entrée, Échap ; la saisie libre reste possible |
| **Progressive disclosure** | montrer le détail seulement quand on le demande | options avancées repliées, FAQ dépliable, « Voir plus » |
