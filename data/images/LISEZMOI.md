# Images de la landing : où les mettre, comment les nommer

Toutes les images de la landing se remplacent sans toucher au code. Il y a deux fichiers à modifier,
dans ce dossier (`data/images/`) :

| Fichier | Ce qu'il pilote |
| --- | --- |
| `photos.json` | les photos, une par emplacement (« slot ») : hero, À propos, services, boutiques, FAQ… |
| `logo-reveal.json` | les logos des boutiques (section « Comment ça marche ») |
| `take-action.json` | la photo de fond et la couleur du texte de la grande carte « Votre ville vous attend » |

Les images elles-mêmes vont dans `public/images/assets/`, un dossier par section.

## 1. Ajouter une photo : la déposer, c'est tout

Les dossiers existent déjà dans `public/images/assets/`, et les chemins sont déjà écrits dans
`photos.json`, en **.webp**. Chaque dossier contient un fichier `.txt` par photo attendue, nommé comme
elle : `hero/hero-main.txt` attend `hero/hero-main.webp`. Le `.txt` rappelle sa place sur la page, son
format et sa taille.

1. **Déposez la photo** dans le dossier, avec le nom du `.txt` et l'extension `.webp` :
   `public/images/assets/hero/hero-main.webp`. Supprimez ensuite le `.txt`.
2. **Décrivez-la** dans `photos.json`, à la ligne du slot (« alt », une phrase simple : ce qu'on voit,
   lu par les lecteurs d'écran et par Google) :

   ```json
   "hero-main": {
     "fichier": "hero/hero-main.webp",
     "alt": "Un marché animé, le matin"
   }
   ```

Tant qu'une photo n'est pas déposée, la page affiche un fond Lagon à sa place, jamais une image cassée.
En local, **relancez `npm run dev`** après avoir déposé des photos (la liste des fichiers présents est
relue au démarrage) ; en ligne, elle est relue à chaque déploiement.

Pour remplacer une photo déjà en place : écrasez le fichier en gardant le même nom.
`"fichier": null` vide volontairement un emplacement.

### Les slots

| Slot | Dossier | Où sur la page | Format | Taille conseillée |
| --- | --- | --- | --- | --- |
| `hero-main` | `hero/` | photo du milieu, sous l'accroche | 4:3 paysage | 2000 × 1500 px |
| `hero-left`, `hero-right` | `hero/` | photos de gauche et de droite du hero | 4:3 | 1600 × 1200 px |
| `content-sticky` | `a-propos/` | photo collante de « À propos » (section sombre) | 4:3 | 1600 × 1200 px |
| `service-<mot>-a`, `service-<mot>-b` | `services/` | les deux photos qui suivent chaque mot de la liste (a = gauche, b = droite ; sur téléphone, seule la b s'affiche) | 4:3 | 1200 × 900 px |
| `work-1` à `work-6` | `boutiques/` | les six photos de la bande inclinée de « Comment ça marche » | 16:10 | 1600 × 1000 px |
| `faq-photo` | `faq/` | photo collante à côté de la FAQ | 4:3 | 1600 × 1200 px |

`<mot>` = `chercher`, `comparer`, `commander`, `payer`, `retirer`, `recevoir`, `offrir`
(ex. `services/service-payer-b.webp`).

Les dossiers `hero/`, `a-propos/`, `services/`, `boutiques/`, `faq/`, `take-action/` et `blog/` sont créés.

### Règles pour les photos

- **Le format est fixé par la page** : une photo d'un autre format est recadrée au centre. Gardez le
  sujet au milieu.
- **WebP**, moins de 500 Ko de préférence (JPG et PNG marchent aussi, en changeant l'extension dans le
  JSON). La page les redimensionne et les compresse toute seule.
- **Noms de fichiers** : minuscules, sans accent ni espace (`hero-main.webp`, pas `Hero Main.WEBP`).
- **Jamais de photo générée par IA.** Unsplash, Pexels, Pixabay ou vos propres photos ; jamais de photo
  de scène sur un produit.

## 2. Les logos des boutiques (`logo-reveal.json`)

Les fichiers vont dans `public/images/assets/logo-reveal/`. Chaque logo est une ligne de la liste
`logos`, affichée dans cet ordre :

```json
{ "fichier": "zephyr.png", "nom": "Zephyr - Produits bio et naturels", "lien": null, "traitement": null }
```

Le logo s'affiche dans sa tuile ; son nom apparaît dans une infobulle au survol (ou au toucher sur
téléphone).

- `fichier` : le nom exact du fichier, extension comprise.
- `nom` : le nom de la boutique, affiché dans l'infobulle et lu par les lecteurs d'écran et par Google.
- `lien` (facultatif) : l'adresse ouverte **dans un nouvel onglet** quand on clique sur le logo (page de
  la boutique, son Instagram…). Elle doit commencer par `https://`. `null` (ou pas de `lien`) = logo
  non cliquable.
- `traitement` : comment le logo est encré.
  - `null`, absent ou `"couleur"` (par défaut) : le logo **dans ses couleurs d'origine**.
  - `"silhouette"` : pour un **PNG ou SVG à fond transparent**. Toute la forme devient noire (blanche si
    la section est sombre), pour une grille d'une seule encre.
  - `"gris"` : le logo passe en noir et blanc ; un fond blanc se fond dans la tuile.
- `cadrage` (facultatif) : comment le logo occupe sa tuile.
  - `"centre"` : le logo est posé au milieu avec une marge, **sa largeur et sa hauteur sont gardées** :
    un logo large (nom écrit à côté du symbole) ou haut tient toujours dans sa tuile, centré, sans
    déborder sur ses voisins. C'est le cadrage par défaut d'un **PNG, WebP ou SVG** (fond transparent).
  - `"plein"` : l'image remplit toute la tuile, avec son propre fond (logo carré sur fond de couleur).
    C'est le cadrage par défaut d'un **JPG** (qui n'a pas de transparence). À utiliser avec `"couleur"`
    ou `"gris"` : une silhouette en plein donne un carré noir.

Chaque boutique peut avoir plusieurs versions dans le dossier (ex. `zephyr.png` symbole transparent,
`zephyr.jpg` carré avec fond, `zephyr-full-logo.png` symbole + nom) : seule celle écrite dans
`fichier` s'affiche.

**Ajouter un logo** : déposez le fichier dans `logo-reveal/`, ajoutez une ligne (avec une virgule entre
deux lignes). **Retirer** : supprimez sa ligne. **Remplacer** : écrasez le fichier, ou changez `fichier`.

- Format conseillé : PNG transparent ou SVG (ou JPG carré avec son fond), environ 800 px de côté : la
  tuile fait au plus 120 px, 800 px reste net sur tous les écrans. Les fichiers actuels ont été
  réduits à 800 px (23 déc. 2026, originaux dans `_archive/logo-reveal-originaux-2026-12-23/`).
- Noms de fichiers sans accent ni espace pour les prochains (`envoûta.png` fonctionne, mais
  `envouta.png` est plus sûr).
- **Seulement avec l'accord de la boutique.** Une liste vide n'affiche rien.

**La tuile « + » (devenir partenaire)** suit les logos. Elle se règle dans le bloc `partenaire` du
même fichier :

```json
"partenaire": { "infobulle": "Devenir partenaire", "email": "partenaires@prelakay.com", "sujet": "Partenariat", "message": "Bonjour,\n\n…" }
```

- `infobulle` : le texte affiché au survol (sur téléphone, il s'écrit dans la tuile).
- `email`, `sujet`, `message` : le clic ouvre la messagerie du visiteur avec ces trois champs déjà
  remplis. Dans `message`, `\n` passe à la ligne.
- Supprimer le bloc `partenaire` retire la tuile.

## 3. La grande carte « Votre ville vous attend » (`take-action.json`)

Comme sur le site modèle, la carte avant le pied de page peut avoir une photo en fond.

1. Déposez la photo dans `public/images/assets/take-action/`, nommée `take-action.webp` (paysage, au
   moins 2400 × 1500 px : elle couvre presque tout l'écran). Le chemin est déjà écrit.
2. Dans `take-action.json`, décrivez-la (« alt ») et réglez la lecture du texte :

   ```json
   {
     "image": "take-action/take-action.webp",
     "alt": "Une rue commerçante en fin d'après-midi",
     "couleurTexte": "#fffaf7",
     "voile": 0.35,
     "couleurVoile": "#052a2e"
   }
   ```

- `image` : tant que le fichier n'est pas déposé (ou avec `null`), fond Lagon dégradé.
- `couleurTexte` : la couleur du titre. Blanc cassé `#fffaf7` sur une photo
  sombre, noir `#0b0c10` sur une photo claire.
- `voile` : de `0` (photo telle quelle) à `0.8` pour assombrir et rendre le texte lisible ; un nombre
  **négatif** (jusqu'à `-0.8`) éclaircit la photo (utile avec un texte noir).
- `couleurVoile` : la couleur du voile qui assombrit (`#052a2e` = Lagon très sombre, `#0b0c10` = noir).

Vérifiez la lecture sur téléphone : si le titre se perd dans la photo, montez le `voile`.

## 4. Les articles du blog (`data/blog/`)

Un article = une ligne dans `data/blog/blog.json` + son texte dans `data/blog/md/<fichier>.mdx`.

```json
{
  "slug": "argent-protege",
  "fichier": "argent-protege.mdx",
  "titre": "Votre argent reste protégé jusqu’au retrait",
  "extrait": "Deux phrases au plus : elles s’affichent sous le titre et dans Google.",
  "date": "2026-12-22",
  "categorie": "guide",
  "sujet": "Argent protégé",
  "image": "blog/argent-protege.webp",
  "alt": "Une cliente récupère sa commande au comptoir",
  "publie": false
}
```

- `slug` : l'adresse de la page (`prelakay.com/blog/argent-protege`) : minuscules, sans accent, tirets.
- Le texte (`.mdx`) : un intertitre commence par `## ` (il entre dans le sommaire), une liste par `1. `
  ou `- `, un mot en **gras** entre deux étoiles doubles, un lien s’écrit [comme ceci](https://app.prelakay.com).
- `categorie` : `guide`, `actualites`, `boutiques` ou `vendeurs`.
- `sujet` : la seconde puce sur l'image (court : 1 à 3 mots).
- `image` : la couverture 16:10 (au moins 1600 × 1000 px) dans `public/images/assets/blog/`, nommée
  comme le slug en `.webp` (`blog/argent-protege.txt` attend `blog/argent-protege.webp`). Sans fichier,
  la carte prend un fond Lagon et l'article n'affiche pas d'image.
- `publie` : `false` = brouillon, visible seulement sur votre ordinateur (`npm run dev`, badge
  « Brouillon ») ; `true` = en ligne au prochain déploiement, dans le carrousel de l'accueil, sur
  `/blog` et dans le plan du site. Le carrousel de l'accueil n'apparaît que s'il y a au moins un article.

## 5. Vérifier

`npm run a-fournir` liste les emplacements encore vides (avec le nom du fichier `.webp` attendu) et le
nombre de logos. Il est aussi lancé après chaque `npm run build`.

Un JSON mal fermé (virgule en trop, guillemet oublié) empêche la page de se charger : le message
d'erreur indique la ligne. Gardez les clés (`photos`, `fichier`, `alt`, `logos`, `nom`, `lien`, `traitement`, `cadrage`) telles quelles.
