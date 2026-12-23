# Mise en page et typographie (SAGA, 20 déc. 2026)

Règles valables sur tout projet ; la charte du projet fixe les valeurs exactes (couleurs, polices).

## Espacement : une seule échelle

1. **8 · 16 · 24 px** (puis 32, 48, 64 entre sections). Aucun nombre « à l'œil » (13, 18, 20 px).
2. **Grouper** : 8 px dans un groupe, 24 px entre deux groupes — la proximité groupe, pas les filets.
3. **Une seule marge** : tout commence sur la même ligne verticale.
4. **Padding égal** : le même espace intérieur dans toutes les cartes d'une famille.
5. **Place pour le pouce** : boutons de 48 px de haut, 8 px entre deux boutons.

## Grille de bureau (landing, pages vitrines)

Maquette **1440 × 820 px**, **32 px** de marge tout autour, **12 colonnes de 82 px**, **gouttières de 24 px**, rangées de 40 px. Chaque bloc se cale sur les colonnes (un texte sur 5 ou 6 colonnes, une image sur 6 ou 7, une carte sur 3 ou 4).

```css
.wrap { max-width: 1440px; margin-inline: auto; padding-inline: 32px;
  display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 24px; }
```

## Typographie : dix réglages

| Problème | Réglage |
|---|---|
| Le gras au survol fait bouger la ligne | réserver sa largeur : `::after { content: attr(data-t); font-weight: 600; height: 0; visibility: hidden; overflow: hidden; display: block }` |
| Le texte paraît bas dans un bouton (jambages) | `text-box: trim-both cap alphabetic` |
| Le souligné coupe les g et les y | `text-underline-offset: .2em; text-decoration-skip-ink: auto` |
| `<sup>` creuse la ligne | `sup, sub { line-height: 0 }` |
| Titres qui sautent d'un palier à l'autre | `font-size: clamp(2rem, 1.2rem + 3vw, 4rem)` |
| Sigles en capitales trop bruyants | `font-variant-caps: all-small-caps` |
| Guillemets droits, mécaniques | guillemets typographiques (« » en français, “ ” en anglais), apostrophe ’ |
| Nom de fichier tronqué sans son extension | couper **au milieu** (`rapport-annu…-2026.pdf`) |
| Trous entre les mots en colonne étroite | `hyphens: auto` (avec `lang`), jamais sur les titres ni les nombres |
| Cartes de hauteurs différentes | `display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2` sur le titre, texte complet en `title` |

## Conseils pratiques

1. Aligner à gauche un texte long.
2. Le texte remplit environ la moitié de la largeur du bouton.
3. Corps de texte en graisse normale.
4. Interligne serré sur les titres (1,05 à 1,2).
5. Ombres en couches : deux ombres douces plutôt qu'une dure.
6. Casse de phrase, partout.
7. Texte teinté sur un fond coloré (jamais gris sur couleur).
8. Aligner sur la ligne de base.
9. Des libellés, pas des placeholders.
10. Une teinte par couleur (ses nuances, pas trois bleus différents).
11. Plus de padding sur les côtés qu'en haut et en bas.
12. Le bouton dit ce qu'il fait, avec le chiffre : « Payer 4,70 $ », pas « Payer ».
13. Plus d'espace au-dessus d'un titre qu'en dessous.
14. En mode sombre, couleurs atténuées (saturation plus basse).
15. Nombres alignés à droite, chiffres tabulaires.
16. Écart entre deux éléments = hauteur du petit texte.
17. Un appel à l'action dans chaque écran vide.
18. Des boutons plus grands sur une landing page.
