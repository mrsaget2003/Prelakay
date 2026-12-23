---
name: prelakay-dashboard
description: "Comment réussir un dashboard Prelakay comme l'espace vendeur (et la console admin) : coque (en-tête, menu par sections, Ctrl+B, palette Ctrl+K), anatomie d'une page (ce qui attend en tête, cartes qui filtrent, onglets à compteurs, barre d'outils), règles des listes (recherche qui filtre pendant la saisie, tri + sens en un contrôle, filtres en pastilles, vues Graphique · Liste · Cartes ou Liste · Grille mémorisées, regroupement par jour, pagination), chiffres (comparés, FitText, tabulaires), squircle partout, couleurs, icônes 3D, illustrations, IA, export, responsive 360 → 1920, à faire et à éviter. Se déclenche sur : dashboard, espace vendeur, console admin, seller, admin, tableau de bord, liste, tri, filtre, vue, tableau, statistiques, KPI, carte de chiffre, page de gestion."
---

# Prelakay — réussir un dashboard (Marc, 28 nov. 2026)

Le modèle : **l'espace vendeur** (`app/seller/`), tel qu'il est sorti de l'upgrade page par page et de l'audit unslop
des 26-27 nov. 2026. La console admin (`app/admin/`) suit les mêmes règles. Ce skill dit **comment construire** une
page de dashboard ; `CLAUDE.md` (décisions) et `prelakay-ui` (charte, matières, icônes) priment en cas d'écart.

**Une phrase à garder en tête : un dashboard Prelakay montre d'abord ce qui attend une action, puis permet de le
traiter sans quitter la page.** Le décor ne compte pas ; la tâche, si.

## 1. Avant de coder une page

1. Écrire en une ligne **ce que la personne vient faire** (« préparer les commandes du jour », « savoir combien je
   peux retirer »). Si la page n'a pas de tâche, elle n'a pas besoin d'exister.
2. Repérer **ce qui attend** (commandes à préparer, litiges avant échéance, questions sans réponse, variantes
   épuisées) : c'est le haut de la page.
3. Vérifier que chaque chiffre affiché **existe dans les données** (règle d'or : rien d'inventé) et que chaque
   règle (montant, éligibilité, statut) vit dans un **module pur** de `lib/domain/` (règle 10 de `CLAUDE.md`).
4. Lire les fiches : [anatomie](references/anatomie.md) · [listes, tri, filtre, vues](references/listes.md) ·
   [chiffres et graphiques](references/chiffres.md) · [formes, couleurs, CSS](references/formes-css.md).

## 2. Les règles qui font la différence

| Faire | Éviter |
|---|---|
| Ce qui attend **en tête**, en cartes qui **filtrent** la liste | Un bandeau d'explication ou une illustration décorative en haut |
| La carte la plus urgente **plus large** que les autres | Trois cartes égales de la même couleur (« template ») |
| **La tuile capitale** (1re tuile d'une rangée de chiffres, ou la case d'argent d'un accueil) **aux couleurs de Prelakay** : mesh lagon-300 / 500 sur lagon-900, texte blanc, pastilles d'évolution sur fond clair — une seule par rangée (Marc, 3 déc. 2026) | Un dégradé générique (violet, bleu-rose), une tuile noire neutre, deux tuiles sombres côte à côte |
| **Bento** pour un accueil : une grande case pour « maintenant », une colonne pour ce qui attend, puis des cases d'une tâche chacune (accueil du livreur, 3 déc. 2026) | Une pile de cartes égales sans hiérarchie |
| Un seul titre : le fil d'Ariane + `<h1>` de `SHead` | Un titre de page puis un sous-titre qui le répète |
| Chaque chiffre **comparé** (« −23 % vs les 7 jours d'avant ») | Un chiffre seul, ou une courbe miniature pour « remplir » une tuile |
| Recherche qui **filtre pendant la saisie**, auto-complétion, « Vouliez-vous dire… ? » | Un bouton « Chercher » |
| **Tri + sens en un seul contrôle** (`SortMenu`), filtres en pastilles avec compteur | Un `<select>` natif, des filtres cachés dans un menu |
| La vue choisie (Graphique · Liste · Cartes) **mémorisée par page** | Re-demander la vue à chaque visite |
| Statuts en **pastilles** : point squircle de 8 px + le mot | Badges de couleur pleins, rouge partout |
| L'action principale **dans la ligne** (« Préparer », « Valider le retrait ») | Ouvrir une fenêtre pour une action d'un clic |
| Le résultat **visible à l'écran** au lieu d'un toast | Un toast « Enregistré » quand la ligne a déjà changé |
| Une **ligne de texte ne casse pas, elle rapetisse** (`FitText`) | Un montant coupé sur deux lignes |
| Le squircle **partout** (champs, boutons, pistes, pastilles, boutons-icônes, points) | Mélanger pilules et squircle sur une même ligne |
| Une page vide = une illustration « Bro » + une phrase + l'action | Un tableau vide avec ses en-têtes |
| L'IA **dans le champ** (ampoule), nourrie des **faits du dashboard** | Un bouton « IA » à part, une IA qui devine |
| Exporter là où on lit (Imprimer · PDF · CSV · Excel) | Un export qui n'affiche qu'un toast |
| Tester à **390 et 1440 px**, regarder les captures | Valider « à l'œil » dans le code |

## 3. Les mots

Vouvoiement, phrases courtes, verbes. Pas de texte évident (« Gérez vos commandes ici »), pas de « données de
démonstration » à l'écran, pas de jargon pour l'acheteur (« escrow » est réservé aux stores et à l'admin). Tout
texte nouveau passe par `t()` (`data/i18n/fr.json`). Libellés d'une ligne ; « … » en dernier recours.

## 4. Les composants à réutiliser (jamais à réécrire)

| Besoin | Composant |
|---|---|
| Titre, fil d'Ariane, actions de la page | `SHead` (`components/seller/shell.tsx`) |
| Recherche + suggestions, tri, barre de liste | `SearchSuggest`, `SortMenu`, `ListBar` (`components/dashboard/listTools.tsx`) |
| Tri par date | `DateSort` (`components/seller/dateSort.tsx`) |
| Vue des données (Graphique · Liste · Cartes) | `DataBar`, `useDataView` (`components/charts/dataView.tsx`) |
| Tuiles de chiffres, graphiques | `VzTile`, `VzTiles`, `VzLine`, `VzCols`, `VzHBars`… (`components/charts/vz.tsx`, Nivo) |
| Statuts | `OST`, `PST`, `DTag` (`components/proto/tags.tsx`) |
| Montant sur une ligne | `FitText` (`components/ui/FitText.tsx`) |
| Export | `ExportMenu` (`components/dashboard/exportMenu.tsx`), `lib/export/doc.ts` |
| Liste déroulante | `Select` (`components/proto/select.tsx`) |
| Écran vide | `Illus` / `EmptyBox` (`lib/ui/illustrations.ts`) |
| Icône 3D | `ic3(nom, "3d")` dans une grande carte, `ic3(nom)` dans une petite tuile (`lib/ui/icons3d.ts`) |
| IA dans un champ | `AiField` (`components/ai/AiField.tsx`) + faits `lib/ai/facts.ts` |
| Attente d'une réponse de l'IA | `AiThinking` (`components/ai/AiThinking.tsx` : sceau qui respire + étapes, jamais trois points) |
| Décision d'argent de la console | `useToast().undoable` (10 s pour annuler, `UNDO_MS`) |
| Coupons en tickets | `CouponBoard` (`components/dashboard/coupons.tsx`) |

## 5. Finir une page

1. Captures à **390 et 1440 px** (et 768 si la page a deux volets), **regardées** ; aucun défilement horizontal.
2. États : vide, un seul élément, beaucoup (pagination), erreur, chargement (squelette, pas de spinner de page).
3. `npx tsc --noEmit -p .`, `npx eslint <fichiers>`, `npx vitest run --pool=threads`, e2e `tests/e2e/vendeur.spec.ts`.
4. Décision datée dans `CLAUDE.md` ; une nouvelle règle d'interface va dans `prelakay-ui` ou ici.
