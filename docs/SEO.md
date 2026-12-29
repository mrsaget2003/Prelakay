# SEO — www.prelakay.com

Ce qui est en place dans ce dépôt, et ce qui reste à régler ailleurs. Détail des décisions :
`_fix/DECISIONS-2026-12-21.md` §15.

## Le résultat Google visé (demande de SAGA, 23 déc. 2026)

Le nom « Prelakay », l'icône lagon, puis un lien principal et des liens annexes : **Accueil, Acheter,
Vendre, Livrer, Blog, FAQ, Pages légales**. Google choisit seul les liens annexes ; on l'y aide avec une
vraie page par lien, un titre clair par page, des liens en dur dans la barre et le pied de page, et le
sitemap. Le texte d'un lien annexe vient en général du **titre de la page** (la partie avant « | »).

| Lien annexe | Adresse | Titre (balise `<title>`) | Où le régler |
| --- | --- | --- | --- |
| Accueil | `https://www.prelakay.com/` | Prelakay \| Cherchez-vous encore votre produit ? | ce dépôt, `content/landing.fr.ts › meta` |
| Acheter | `/acheter` → `https://app.prelakay.com` | Acheter près de chez vous \| Prelakay | dépôt `Prelakay-web` (application) |
| Vendre | `/vendre` → `https://vendeurs.prelakay.com` | Vendre en ligne : ouvrez votre boutique \| Prelakay | dépôt `Prelakay-web` (espace vendeur) |
| Livrer | `/livrer` → `https://partenaires.prelakay.com` | Livrer avec Prelakay : devenez livreur partenaire | dépôt `Prelakay-web` (espace partenaires) |
| Blog | `/blog` | Blog : bien acheter, bien vendre \| Prelakay | ce dépôt, `landing.seo.blog` |
| FAQ | `/#faq` (section de l'accueil) | (titre de l'accueil) | ce dépôt, `data/faq/landing-faq.json` |
| Pages légales | `/legal/<texte>` | le titre de chaque texte (`data/legal/*.md`) | ce dépôt, `data/legal/` |

`/acheter`, `/vendre` et `/livrer` sont des redirections temporaires (307, `lib/redirects.ts`) : il
n'y a pas de page sur www, le titre affiché est celui de la page d'arrivée. La FAQ (une ancre) et les
textes légaux peuvent apparaître comme liens « Aller à » ou comme pages séparées : c'est Google qui
choisit.

### Titres des trois espaces (validés par SAGA le 23 déc. 2026)

| Espace | `<title>` | `<meta name="description">` |
| --- | --- | --- |
| Acheter | Acheter près de chez vous \| Prelakay | Les produits des boutiques de votre ville, en ligne. Votre argent reste protégé jusqu'au retrait ou à la livraison. |
| Vendre | Vendre en ligne : ouvrez votre boutique \| Prelakay | Mettez votre boutique en ligne et recevez des commandes payées d'avance, sans changer votre façon de vendre. |
| Livrer | Livrer avec Prelakay : devenez livreur partenaire | Livrez les commandes des boutiques de votre zone, à votre rythme. |

## En place dans ce dépôt

- Adresse canonique `https://www.prelakay.com` (`lib/seo.ts`), titres, descriptions, Open Graph et
  carte X sur chaque page (`pageMetadata()`).
- Icône : `public/icons/` + `public/favicon.ico` (logo blanc sur lagon).
- Image de partage : `public/og-images/og-default.jpg` (version allégée de `og-images.jpg`, rangé dans `../_retires-2026-12-29/Prelakay/`).
- Données structurées : `Organization` + `WebSite` partout, `FAQPage` sur l'accueil, `Article` sur le blog.
- `robots.txt` ouvert, `sitemap.xml`, `public/llms.txt`.

## À faire hors du code

1. Redirection 301 `prelakay.com` → `www.prelakay.com` (hébergeur ou DNS).
2. Google Search Console : ajouter `https://www.prelakay.com`, soumettre `/sitemap.xml`.
3. Poser les titres des trois espaces dans `Prelakay-web`.
