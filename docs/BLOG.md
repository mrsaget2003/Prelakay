# Blog : articles, vues, partage, langues

Mis à jour le 29 déc. 2026.

## Publier un article

1. Le texte va dans `data/blog/md/<slug>.mdx` (Markdown : `##` pour les sous-titres, liens, listes, gras).
2. La fiche va dans `data/blog/blog.json` : titre, extrait, date, catégorie, sujet, image, texte alternatif, `publie`.
3. L'image va dans `public/images/assets/blog/` en `.webp`. Après avoir ajouté une image, relancez `npm run dev` : la liste des images est relue au démarrage seulement.
4. Un article avec `"publie": false` est un brouillon. On le voit en local, avec un badge « Brouillon ». Le site publié ne l'affiche pas. Passez à `true` quand le texte est relu.
5. Retirez les `[COPY À VALIDER]` une fois le texte validé. `npm run a-fournir` liste ceux qui restent.

## La page /blog (29 déc. 2026)

- **Article à la une** : mettez `"epingle": true` sur un article de `blog.json` et `false` sur les autres. Plusieurs articles épinglés forment un carrousel. Sans article épinglé, c'est le plus récent.
- **Tags** : ce sont les catégories (`categorie`). Seules celles qui ont un article publié s'affichent, chacune avec son icône.
- **Tri** : plus récents ou plus anciens. L'article épinglé reste en tête.
- **Recherche** (`lib/blog-search.ts`) : dans tout l'article (titre, sujet, catégorie, intertitres, extrait, texte), les plus pertinents d'abord. Elle accepte les fautes de frappe, les mots incomplets et les mots proches (« payer » trouve « argent »), même tapés en anglais ou en créole. La liste des mots proches est `GROUPS`, en haut du fichier.
- **Suggestions** : la fin du mot, les tags, les articles et les passages d'articles s'affichent sous le champ. Flèches et Entrée pour choisir, Échap pour fermer.
- « Recevoir les nouveautés » mène au formulaire de la lettre d'information, dans le pied de page.

## Compteur de vues

- Chaque navigateur compte **une fois** par article : il s'en souvient. Les robots ne comptent pas. Une même adresse IP compte au plus une fois toutes les 30 minutes par article.
- Le nombre s'affiche sur la carte de l'article (s'il est supérieur à 0) et en haut de l'article.
- **Où les vues sont gardées :**
  - **Site publié (Netlify)** : dans la feuille Google de la lettre d'information, onglet « Vues ». L'onglet est créé tout seul. Il faut coller la nouvelle version de `apps-script/Code.gs` dans Apps Script, puis **Déployer → Gérer les déploiements → Modifier → Nouvelle version**. L'adresse du déploiement ne change pas.
  - **En local, ou si Apps Script n'a pas encore l'action « vues »** : dans `data/blog/views.json`. Ce fichier est réécrit à chaque vue en local. Sur Netlify, il ne peut pas être modifié et sert seulement de valeur de départ.

## Partage

- Le bouton « Partager » est sous le titre de l'article et dans le bloc de fin.
- Il ouvre une fenêtre avec WhatsApp, Facebook, X, Telegram, Threads, LinkedIn, SMS, e-mail, et « Plus » quand le téléphone sait partager lui-même. Elle a aussi un bouton « Copier » pour le lien.
- Le lien partagé est toujours l'adresse française de l'article (`https://www.prelakay.com/fr/blog/<slug>`).
- Les logos viennent de `public/images/social/`.

## Langues

- Les adresses sont `/fr` (par défaut), `/en` et `/kr`. Une adresse sans langue (`/`, `/blog`) mène au français, ou à la langue choisie dans le pied de page (le site s'en souvient).
- Les textes de la page d'accueil sont traduits dans `content/landing.en.ts` et `content/landing.kr.ts`. La FAQ est traduite dans `data/faq/landing-faq.en.json` et `.kr.json`. Ces traductions sont à relire. Pour le créole, faites-les relire par une personne dont c'est la langue.
- Les articles et les textes légaux restent en français. Les pages `/en` et `/kr` les affichent avec une courte note. Pour Google, la version de référence est l'adresse `/fr`.
- `/kr` est l'adresse choisie par SAGA. Le code de langue envoyé aux moteurs est `ht` (créole haïtien).
