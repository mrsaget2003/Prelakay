# Anatomie d'un dashboard Prelakay

## La coque (déjà construite : `SellerShell`, `components/seller/shell.tsx`)

- **En-tête blanc** : logo + nom de l'espace (« Espace vendeur », Fraunces), recherche en squircle au centre
  (ouvre la palette **Ctrl+K**, `cmdk`), l'action la plus fréquente en bouton plein (« Valider un retrait »), puis
  des boutons-icônes squircle : assistant du store (robot), Aide et support (casque), notifications (cloche +
  compteur rond), le store en pastille, retour aux achats. Rien de démo dans l'en-tête.
- **Menu latéral par sections**, comme la console admin : titre de section en texte seul (sans icône ni émoji),
  sous-pages cliquables avec leur icône (`lib/demo/sellerMenu.ts`). Réductible en icônes (bouton en haut,
  **Ctrl+B**, mémorisé). Page active en lagon plein. Les groupes restent ouverts (pas d'accordéon).
- **Fond de page teinté lagon** (`#edf2f2`), cartes blanc cassé, une seule ombre douce, rayon 20-24 px en
  squircle, 20 px entre les cartes, 24 px dans les cartes.
- **Mobile** : barre du haut avec le titre (non répété dans la page), menu en tiroir, action principale collée en bas.

## Une page, de haut en bas

1. **`SHead`** : fil d'Ariane (« Accueil › Commandes »), `<h1>` (un seul titre ; si la page a une promesse, elle
   devient le titre et le mot technique reste dans le fil d'Ariane — cf. Plans), actions de page à droite (export,
   vue, période).
2. **Ce qui attend** : 2 à 4 cartes de chiffres qui **filtrent** la liste au clic (`aria-pressed`). La plus urgente
   est plus large (grille `1.6fr 1fr 1fr` dès 768 px) et dit **quoi** (« La plus ancienne : PK-980 · 10:42 »).
   Une carte qui ne mène à rien n'a pas sa place.
3. **Onglets en pastilles** hors de toute carte, avec compteur (« À préparer 2 »), défilant au doigt.
4. **Barre d'outils** : recherche (filtre pendant la saisie) · nombre de résultats · tri + sens · vue · export.
5. **Le contenu** : liste groupée par jour, grille de cartes, ou deux volets (liste à gauche, détail à droite dès
   1024 px ; en dessous, le détail s'ouvre sous l'élément).
6. **Rien en bas** sauf la pagination (au-delà d'environ 15 lignes) ou « Personnaliser » (accueil).

## Gabarits qui marchent (à copier)

| Page | Gabarit |
|---|---|
| Accueil | Trois cartes en tête (store + anneau SHS · argent disponible · « À faire » en tuiles), puis blocs d'un tiers / deux tiers déplaçables (dnd-kit, plan payant) |
| Commandes | Ce qui attend (3 cartes) · onglets · barre · lignes groupées par jour : photo, n° + heure + acheteur, article, mode de remise + paiement, total, statut, action |
| Produits | Onglets d'état · recherche · tri · vue Liste / Grille mémorisée · motif de refus en encadré |
| Stock | Chiffres qui filtrent (épuisées, stock bas, total) · deux volets : produits triés par urgence / variantes avec − / + |
| Votre argent | « Disponible maintenant » en très grand (`FitText`, devise à part) · barre répartie (escrow, disponible, dépensé, versé) · transactions par jour |
| Avis, Questions | Indicateur capital (« N attendent votre réponse ») · onglets · mosaïque de cartes · réponse écrite sous l'élément, ampoule IA dans le champ |
| Marketing | Cartes rectangles deux par ligne : icône 3D, nom, état réel (point + mot), chiffres de l'outil, « Gérer » / « Lancer » |
| Aide et support | À gauche : recherche + aide tirée de l'état du store + rubriques ; à droite, collé : niveau de support du plan, message, suivi des demandes |

## Deux volets, palette, personnalisation

- Deux volets = `display:grid; grid-template-columns: minmax(0,1fr) minmax(0,1.4fr)` dès 1024 px ; panneau de
  droite `position: sticky`. `react-resizable-panels` pour l'admin (panneau de détail redimensionnable).
- Palette Ctrl+K : actions, pages, commandes ; les raccourcis de démo y vivent, jamais dans l'en-tête.
- Personnaliser l'accueil (déplacer, masquer) : réservé aux plans payants (`lib/domain/sellerHome.ts`).
