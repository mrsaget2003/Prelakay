# Mesure d'audience — www.prelakay.com

Choix de SAGA (23 déc. 2026) : **Cloudflare Web Analytics**. Gratuit, sans cookie (donc sans bandeau de
consentement), il compte les visites, les pages vues, les sources, les pays, les appareils et la vitesse
réelle des pages (Core Web Vitals). Les chiffres s'affichent dans la console admin, page **Croissance ›
Site vitrine** (dépôt `prelakay-PWA`).

## 1. Sur la landing (ce dépôt, hébergé sur Netlify)

1. Cloudflare › Web Analytics › **Add a site** : `www.prelakay.com`. Le site n'a pas besoin de passer par
   le proxy Cloudflare.
2. Dans **Manage site**, copiez la valeur `token` du bout de code.
3. Netlify › Site configuration › Environment variables : `NEXT_PUBLIC_CF_BEACON_TOKEN` = ce jeton, puis
   redéployez. Le script `beacon.min.js` est ajouté par `app/layout.tsx` ; sans jeton, rien n'est chargé.

## 2. Dans la console admin (dépôt `prelakay-PWA`)

Variables serveur (jamais `NEXT_PUBLIC_`) :

| Variable | Où la trouver |
| --- | --- |
| `CF_API_TOKEN` | Cloudflare › My Profile › API Tokens › Create token, permission « Account › Account Analytics › Read » |
| `CF_ACCOUNT_ID` | l'identifiant du compte (tableau de bord Cloudflare, colonne de droite) |
| `CF_WEB_ANALYTICS_SITE_TAG` | l'identifiant du site dans Web Analytics (différent du jeton du bout de code) |

Code : `lib/analytics/siteAnalytics.ts` (requête GraphQL, cache 10 min), route
`/api/admin/site-analytics?days=7|30|90`, composant `components/admin/SiteAnalytics.tsx`, test
`tests/unit/siteAnalytics.test.ts`. Sans les trois variables, la section dit « Mesure d'audience à
brancher ».

**[À CONFIRMER] au premier essai** : la doc publique de Cloudflare ne décrit pas les noms exacts des
jeux de données Web Analytics dans l'API GraphQL (`rumPageloadEventsAdaptiveGroups`,
`rumWebVitalsEventsAdaptiveGroups`, champs `…P75`) ni l'emplacement du `siteTag`. Si un nom est faux, la
section affiche le message d'erreur de Cloudflare : il suffit alors de corriger la requête de
`buildQuery()`.

## Limites

- Pas d'événements personnalisés (clics sur « Commencer », inscriptions) : les inscriptions à la lettre
  se comptent dans la feuille « Abonnés » (Apps Script).
- Les visiteurs qui bloquent les scripts de mesure ne sont pas comptés.
