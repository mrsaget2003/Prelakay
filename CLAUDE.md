# CLAUDE.md — Prelakay

Point d'entrée pour tout agent (Claude Code ou autre) travaillant dans ce dépôt. Ce fichier n'a pas vocation à dupliquer `docs/` : il **oriente** vers le bon document selon ce que vous faites, et porte les règles transverses qui s'appliquent quel que soit le document consulté. SAGA est le porteur de projet ; toute mention de « valider avec SAGA » renvoie à lui.

## Le projet

Prelakay est une marketplace à la haïtienne : commandes en ligne auprès de commerces locaux, retrait en magasin ou livraison, argent protégé jusqu'à la remise (escrow). Ce dépôt porte la **landing page publique** (`www.prelakay.com`) — vitrine, pages partenaires, blog, documentation, marque — distincte de l'application (PWA, `app.prelakay.com`), de l'espace vendeur et de l'admin, qui vivent dans `Prelakay-web`.

**Contact** : `dev@prelakay.com` · [www.prelakay.com](https://www.prelakay.com)

## Carte des documents — quoi lire selon la tâche

| Vous travaillez sur… | Allez d'abord dans… |
| --- | --- |
| Une couleur, une police, un composant, un espacement, le logo | `docs/DESIGN-PRELAKAY.md` (v1.1) — **seule source de vérité** |
| La landing v3 (sections, références, mouvement) | `_fix/DECISIONS-2026-12-21.md` (prime), puis `_fix/00-MASTER-PROMPT.md` et le `_fix/SPRINT-*.md` du sprint en cours |
| Le découpage en pages de la landing, le SEO, le blog, l'ordre des étapes | `docs/PLAN.md` |
| Quel skill Claude Code invoquer, et dans quel ordre | skill `prelakay-subskills` |

Si un document de `docs/` contredit ce fichier sur un point de détail, **le document spécialisé gagne** — ce fichier ne porte que ce qui est transverse ou pas encore écrit ailleurs.

## Règles du projet

1. **Rien ne part en code avant d'être formalisé** dans les docs (PRD, `docs/PLAN.md`) et validé par SAGA. Un document marqué « proposition » n'est un feu vert qu'une fois SAGA passé dessus explicitement.
2. **`docs/design-prelakay.md` v1.1 est la seule source de vérité** pour couleurs, typographie, logo, composants. Toute valeur ailleurs qui le contredit est une erreur à corriger, pas une variante à garder.
3. **Une étape à la fois, vérifiable au navigateur**, avant de passer à la suivante (voir l'ordre dans `docs/PLAN.md` §7). Jamais plusieurs pages ou fonctionnalités en parallèle sans point de contrôle.
4. **`prefers-reduced-motion` est respecté partout** : aucune animation hors chargement quand il est actif.
5. **Aucune nouvelle dépendance** (paquet npm, service tiers, API payante) **sans validation explicite de SAGA** au préalable — proposer, pas installer.
6. **Vouvoiement partout, ton direct et chaleureux**, jamais de jargon technique dans le texte visible par un utilisateur (`docs/design-prelakay.md` §1).
7. **Référence AliExpress : la structure et les mécaniques, jamais la peau.** Pour les écrans à forte mécanique (recherche, fiche produit, panier, dashboards), s'inspirer de l'organisation d'AliExpress pour aller vite (`_archive/landing-v2-2026-12-21/docs/DESIGN.md` §9, archivé). Ne jamais reprendre ses couleurs (rouge/orange), son logo, ses textes, ses badges ou programmes commerciaux — l'identité visuelle vient toujours de `docs/design-prelakay.md`.
8. **Les textes légaux** (mentions, confidentialité, conditions) n'existent qu'à un seul endroit validé à la fois ; toute copie ailleurs (ex. pied de page de la landing) est synchronisée à la main tant qu'il n'y a qu'une seule source (`data/legal/documents.json` côté PWA).
9. **La landing est ouverte aux robots partout** (`robots.txt` : `allow: "/"`), contrairement au PWA et à l'admin. Ne jamais copier la config robots d'un espace vers l'autre sans vérifier ce point.
10. **Tout asset republié publiquement respecte sa licence** — voir Crédits ci-dessous. Un statut y change seulement sur instruction explicite de SAGA.

## Stack

Next.js (App Router, TypeScript), export statique dès que possible. **Pas de Tailwind, pas de CDN de polices** : CSS via les tokens de `docs/design-prelakay.md` §8.5 (variables `--color-*`, `--radius-*`, `--space-*`, à recâbler dans `app/globals.css` au Sprint 0), polices servies en local en `.woff2` depuis `public/fonts/_woff2/`. Toute addition (analytics, MDX pour le blog…) passe par la règle 5.

## Décisions récentes

- **29 déc. 2026 — Ménage de `public/`.** Tout ce que le site n'utilise pas (illustrations, maquettes, packs d'icônes, modèles 3D, moyens de paiement…) est sorti du dépôt, avec les chemins d'origine, dans `../_retires-2026-12-29/Prelakay/`. Pour s'en servir : copier dans `public/` le seul fichier utile. Gardés : `public/logo/` et les logos de réseaux cités dans `data/social.json`. Les chemins `public/illustrations/…` du tableau des licences plus bas s'y trouvent maintenant ; les licences ne changent pas.
- **29 déc. 2026 — Blog, icônes, IndexNow, textes légaux.** Page `/blog` (réf. blogs.bing.com) : article épinglé en grand (`"epingle": true` dans `data/blog/blog.json` ; plusieurs = un carrousel), recherche tolérante aux fautes avec suggestions (`lib/blog-search.ts`), tri par date, tags avec icônes, bouton vers la lettre d'information. Icônes d'interface : Iconly duotone posées en masque (`lib/iconly.ts`, `public/icons/ui/`) ; Font Awesome reste dans le code (logos de marques et repli). Textes légaux : l'application fait foi, `node scripts/legal-sync.mjs` les recopie ici. Après une mise en ligne qui ajoute ou change des pages : `node scripts/indexnow.mjs` (Bing). `/credits`, `/legal` et `/about/blog` sont redirigées.
- **25 déc. 2026 — Référencement.** Les articles publiés reviennent dans le plan du site (`/fr/blog/<slug>`). Données pour Google : autre nom « Prélakay » autorisé **seulement** dans le champ invisible `alternateName` (exception à la règle sans accent, pour ceux qui tapent l'accent) ; date de création décembre 2025 (`foundingDate`), lancement public prévu en 2027 ; pas de fondateur nommé ni de ville. Réseaux et support WhatsApp repris dans `public/llms.txt`.
- **24 déc. 2026 — Nom du site, pages dans Google, icône.** Titre de l'accueil : « Prelakay | Votre marché en ligne » (fr et kr), « Prelakay | Your online market » (en) ; landing.fr.ts est le modèle des traductions, un texte traduit fidèlement du français validé est validé. L'accueil français est servi à la racine `/` (réécriture, plus de redirection vers `/fr`, adresse canonique `/`) pour que Google lise le nom du site « Prelakay ». Les pages `/acheter`, `/vendre`, `/livrer`, `/support`, `/legal` faites dans la journée ont été retirées le soir (SAGA) : restent les redirections brutes (`/vendre` → `vendeurs.prelakay.com`, aussi `/fr/vendre`). Plan du site réduit à : accueil, blog, conditions d'utilisation, conditions des vendeurs, moyens de paiement, confidentialité (documentation à ajouter quand sa page existera). Nouveau favicon seulement : logo lagon sur fond transparent (`public/favicon.ico`) ; les autres icônes restent les anciennes. Logos des boutiques en couleur par défaut, avec leur nom en infobulle. Détail : `docs/PLAN.md` §2 bis.
- **23 déc. 2026 — Blog partageable, vues, langues.** Trois articles en brouillon (Prelakay, soutenir, devenir store). Chaque article a un compteur de vues : `data/blog/views.json` en local, onglet « Vues » de la feuille Apps Script en ligne. Il a aussi une fenêtre de partage. Le site existe en `/fr` (défaut), `/en` et `/kr`, avec le choix dans le pied de page, sans bibliothèque. Articles et textes légaux restent en français. En-têtes de sécurité ajoutés. Détail : `_fix/DECISIONS-2026-12-21.md` §17 et `docs/BLOG.md`.
- **22 déc. 2026 (fin de soirée) — Pied de page et lettre d'information.** Logo du pied de page remis comme avant (il sort du bas). Groupe « Centre d'aide » : l'e-mail `contactez-nous@prelakay.com` et le Support WhatsApp ; puis « Suivre » (Instagram, X, Chaîne WhatsApp, icônes de `public/images/social/`, liste dans `data/social.json`) ; on n'affiche aucune ville. Grille des boutiques : « Retrouvez-les sur notre plateforme » et une tuile « + » qui ouvre un e-mail à `partenaires@prelakay.com`. Aucun texte sous 12 px. La lettre reprend le processus de la liste du lancement : `/api/newsletter` → Google Apps Script (`apps-script/Code.gs`, e-mail de bienvenue), validé par SAGA ; mise en service dans `docs/NEWSLETTER.md`. Les adresses écrites dans la FAQ deviennent des liens. Détail : `_fix/DECISIONS-2026-12-21.md` §14 et ses deux suites.
- **22 déc. 2026 (soir) — Site de conversion.** La landing pousse vers l'application : acheter `app.prelakay.com`, vendre `vendeurs.prelakay.com`, livrer `partenaires.prelakay.com`. Barre : Accueil · Blog (page à part) · FAQ. Images, logos des boutiques, fond de la bande finale, magasins d'applications, réseaux et liste légale pilotés par `data/` (mode d'emploi : `data/images/LISEZMOI.md`). Pas de crédits. Détail : `_fix/DECISIONS-2026-12-21.md` §11-12.
- **22 déc. 2026 — Nouveaux templates principaux : motiveone.com et plasma.org (+ getsphere.com).** Ajoutés à Sidejob, qui garde le hero et la navigation. Répartition des sections dans `_fix/DECISIONS-2026-12-21.md` §9, **validée par SAGA le 22 déc.** : tous les templates sont utilisables tant que le site reste cohérent (mouvement, typo) ; le préchargeur reste l'intro de Sidejob ; bandeau de logos, avis et compteurs sont repris avec des emplacements `[À FOURNIR]`, remplis seulement avec de vraies données. Barre fixe : fondu dessous au scroll. Avant chaque travail sur la landing, on charge ces sites à 1440, 820 et 390 px.
- **21 déc. 2026 — Landing v3 : reprise à zéro, template itsasidejob.com.** Décisions de SAGA dans `_fix/DECISIONS-2026-12-21.md`, qui priment sur le master et les sprints : code v2 archivé dans `_archive/landing-v2-2026-12-21/` ; toute la home suit Sidejob (les autres références gardent leurs sections) ; navigation de Sidejob avec `full-logo-lagon.svg` ; hero = l'accroche sous les photos qui s'écartent au clic ; sons actifs par défaut et joués seulement sur un geste (précision du 21 déc.), fichiers sous licence libre soumis avant téléchargement ; stack CSS Modules + GSAP + Lenis (pas de Tailwind) ; photos Unsplash dans `public/images/assets/<section>/`. On repart du Sprint 0. L'entrée « Hero et navigation » ci-dessous est remplacée.
- **21 déc. 2026 — Nom sans accent.** On écrit toujours **Prelakay** / **prelakay** (wordmark, URL), jamais avec accent, dans les docs, la mémoire, le code et les textes. Seuls les vrais chemins de dossier (`2. Prélakay/`) gardent leur accent.
- ~~**21 déc. 2026 — Hero et navigation.**~~ Remplacée le même jour par la landing v3 ci-dessus (nav afternow et preloader v2 archivés).

- **20 déc. 2026 — Landing v2 (refonte details.so).** Le plan de travail est `_fix/00-MASTER-PROMPT.md` + un fichier par sprint (`_fix/SPRINT-0…5`), planches de référence dans `_fix/Prelakay-Details-Prompts/refs/`. Un sprint à la fois. L'ancienne landing (v1) est archivée dans `_archive/landing-v1-2026-12-20/` (exclue de TypeScript et d'ESLint). Arbitrages par rapport au master : pas de Tailwind (CSS Modules + tokens `--color-*` de `app/globals.css`, noms du design doc conservés au lieu des `--pk-*` du master) ; code à la racine (`components/`, `lib/`, `content/`) et non dans `src/`. GSAP (+ SplitText, ScrollTrigger, Flip, CustomEase) et Lenis étaient déjà dans `package.json` : aucune dépendance ajoutée. Tout le texte vit dans `content/landing.fr.ts` ; `npm run a-fournir` liste les `[COPY À VALIDER]`, `[À CONFIRMER]` et slots d'images vides (aussi lancé après `npm run build`).

## Crédits & licences des assets

Confirmé par SAGA le 21 novembre 2026 — tous les assets ci-dessous sont utilisables, y compris en republication publique (`/marque` notamment).

| Asset | Source | Statut |
| --- | --- | --- |
| Fraunces, Onest | Google Fonts (SIL Open Font License) | ✅ |
| Surgena (wordmark) | fournisseur de la police du logo | ✅ confirmé par SAGA |
| Formes 3D Squiggle / clay (`public/illustrations/Squiggle_3D/`, `shape-clay_3D/`, `deco/`) | pack d'illustrations 3D | ✅ confirmé par SAGA |
| Fluent Emoji (illustrations 3D type `hand-guestures_3D`) | Microsoft, licence MIT | ✅ |
| Illustrations storyset (`public/illustrations/storyset/bro`, `/rafiki`) | Storyset / Freepik | ✅ confirmé par SAGA |
| BoxIcons | open-source | ✅ fallback en attendant l'accès au MCP Iconly Pro payant |
| Photos vitrine | Unsplash (licence libre) | ✅ jamais sur un produit, uniquement pages « vitrine » (partenaires, home) |
| Logo Prelakay (`public/logo/`, `_README/logo/`) | Prelakay LLC | ✅ propriétaire — usage externe avec attribution (voir `/marque` une fois publiée) |
