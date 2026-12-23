# 06 — Technique, domaines et feuille de route

Sources : `docs/dev/04-trd.md`, `docs/dev/06-plan.md`, `CLAUDE.md`, `landing/PLAN.md`, `CHANGELOG.md`.

## Domaines et dépôts (✅ 21 nov. 2026)

| Domaine | Quoi | Où vit le code |
|---|---|---|
| `www.prelakay.com` | **Landing** (SEO renforcé, analytics, blog, partenaires, marque, documentation) | dépôt **public** séparé `Prelakay-landing` |
| `app.prelakay.com` | App acheteur (PWA) | dépôt privé, branche `PWA` |
| `vendeur.prelakay.com` | Espace vendeur (avec sa connexion : on se connecte avec le compte acheteur qui a ouvert le store) | branche `dashSeller` |
| `admin.prelakay.com` | Console admin, **sans SEO** | branche `dashAdmin` |
| `fournisseurs.prelakay.com` | Espace fournisseurs (V1.2) | — |
| `ads.prelakay.com` | Annonceurs extérieurs (V3, 🟡) | — |

Dépôt privé : `main` (tronc de travail) + les 3 branches de déploiement. Adresses avec la langue : `/fr/…`
(le créole = ajouter `ht`).

## Stack (« un outil par besoin, gratuit autant que possible »)

- **Next.js 16** (PWA via Serwist), une seule application servant les trois espaces (`APP_SPACE`).
- **Supabase** (Postgres, région Europe) — lecture et écriture côté serveur seulement, RLS activée sans politique.
- **BetterAuth** dans Next.js (pas de domaine d'auth à acheter). Codes de connexion par e-mail.
- **Vercel** pour le déploiement (depuis le 20 déc. 2026, remplace Netlify ; Analytics et Speed Insights) ; **Google Maps** pour les cartes (24 nov.) ; **Convex** pour le temps réel ; **Nivo** pour les graphiques ;
  **Resend** pour l'e-mail ; WhatsApp (API non officielle, à sens unique) ; **Gemini** côté serveur (recherche
  photo, aide à la rédaction, assistant du dashboard tech — toute API d'IA ajoutée dans l'admin doit marcher, Gemini en dernier recours).
- UI : `sonner` (toasts « île dynamique », `useToast()`), `motion`, `embla-carousel-react`, `vaul`, `@number-flow/react`. Icônes : **Tabler Icons** en duotone
  (décidé le 19 déc., remplace Font Awesome et BoxIcons). Pas de Tailwind, pas de shadcn.
- Aucune clé dans le code (variables d'environnement), une dépendance utile s'ajoute en l'annonçant (règle 5 du 24 nov.).
- Performance mesurée en **4G normale** ; WCAG 2.2 AA ; mobile dès 360 px.
- Conservation : 3 ans (commandes), 12 mois (recherches).

## Ordre de construction (`06-plan.md`, ✅ 29 oct. 2026)

1. Landing v1 « ads » rapide (capter des e-mails) →
2. **PWA complet — échéance fin décembre 2026** (priorité absolue) →
3. Dashboard admin minimal en parallèle →
4. **Landing finale** (Phase 11bis) : après le PWA, avec un vrai produit à montrer et des témoignages réels →
5. Dashboard vendeur complet → **app Flutter** (dernière).

Méthode : toute l'interface sur données de démonstration, puis branchement Supabase domaine par domaine.
Les règles métier vivent dans des modules purs testés (`lib/domain/`, `lib/events/`, `lib/config/`).

## Le pilote

- **Ville** : Les Cayes (Sud d'Haïti), communes voisines pour la livraison.
- **Avant toute communication grand public** : 20 à 30 stores pilotes actifs (produits ajoutés chaque semaine).
- **Objectif de fin de pilote** ✅ (5.6) : **100 commandes retirées par semaine** et **taux de retrait ≥ 85 %**.
- Suivi : taux de retrait chaque semaine, rétention des stores à 30 / 60 / 90 jours, libération automatique de
  l'argent après validation du code.
- Publicité payante (Facebook Ads…) **pas avant** d'avoir prouvé la rétention des stores pilotes (PRD §4) ;
  marketing surtout sur les réseaux de Prelakay.
- Ces chiffres sont des **objectifs internes** : ne pas les présenter comme des résultats.

## Points encore ouverts (ne pas trancher dans un texte)

Voir `docs/openQuestions.md`. En bref : taux exacts par catégorie ; enchaînement 3e-7e jour du non-retrait ;
objectifs affichés aux stores (90 % de retrait, 2 h) ; anti-abus du parrainage ; grille du prix de Prelakay Import ;
badges de marque étrangère ; agent ou principal, fiscalité ; CGU et confidentialité (relecture par un avocat
haïtien) ; montants et conditions des pages partenaires ; numéro WhatsApp du support ; réponse écrite de la BRH.
