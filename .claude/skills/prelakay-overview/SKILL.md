---
name: prelakay-overview
description: Référence complète de Prelakay, de A à Z — ce qu'est le produit, pour qui, comment il marche (retrait, livraison, PrelakayPay, argent protégé, Coins, Prelakay+, plans de store, publicité, events, sourcing, fournisseurs), la marque, les chiffres décidés et ceux qui restent ouverts, la feuille de route, et un guide de copywriting / marketing (messages par public, titres, objections, structure de landing, SEO, mots interdits). À charger AVANT d'écrire la landing page (www.prelakay.com), un texte marketing, une pub, un post, un pitch, un deck, un e-mail, une FAQ, une page partenaire, ou de briefer quelqu'un sur le projet. Se déclenche sur : landing, copy, copywriting, marketing, pitch, présentation, deck, slogan, titre, accroche, pub, ads, post, réseaux sociaux, e-mail, newsletter, SEO, « explique le projet », « c'est quoi Prelakay », vision, proposition de valeur, positionnement, diaspora, vendeurs, commerçants.
---

# Prelakay — vue d'ensemble (A → Z)

**Version 1.0 · 24 nov. 2026.** Synthèse des sources de vérité du dépôt, écrite pour qu'un humain
ou un agent puisse parler de Prelakay **juste**, sans rien inventer. Elle ne remplace pas les
sources : en cas d'écart, **elles gagnent**, dans cet ordre :

1. `CLAUDE.md` › « Décisions récentes » (le plus récent l'emporte)
2. `docs/dev/01-prd.md` (périmètre) · `CHANGELOG.md` (versions) · `docs/openQuestions.md` (ce qui est ouvert)
3. `docs/design-prelakay.md` v1.1 (couleurs, polices, ton) · `docs/specs/*.md` (détail des blocs validés)

Si cette fiche date (une décision plus récente existe dans `CLAUDE.md`), corrigez la fiche.

## La règle d'or du texte : rien d'inventé

Prelakay vend de la **confiance**. Un chiffre faux, un faux avis ou un faux logo de partenaire
détruit exactement ce qu'on vend. Donc :

- **Pas de preuve sociale inventée** : aucun nombre d'utilisateurs, de stores, de commandes,
  aucun témoignage, aucune note moyenne, aucun logo de partenaire tant qu'ils n'existent pas.
  Le pilote n'a pas encore ouvert. On remplace la preuve par **le mécanisme** (« votre argent
  reste protégé jusqu'au retrait ») — c'est vérifiable et c'est plus fort.
- **Pas de superlatif invérifiable** : « le premier », « le n°1 », « le moins cher », « des milliers ».
- **Un point ⚠️ ouvert ne s'écrit pas comme décidé.** Chaque chiffre de ces fiches porte son
  statut : ✅ décidé · 🟡 proposé / valeur de départ réglable · ⚠️ ouvert. Dans le doute, une
  phrase sans chiffre.
- **Pas de promesse que le produit ne tient pas** : pas de « livraison gratuite » sans condition,
  pas de « paiement à la livraison » (non retenu), pas de « ouvert 24 h/24 », pas de créole (v2).

## Prelakay en une phrase, un paragraphe, une minute

**Une phrase.** Prelakay met en ligne les boutiques de votre ville : vous commandez, votre argent
reste protégé, et vous retirez au comptoir ou vous vous faites livrer.

**Un paragraphe.** Prelakay est une marketplace haïtienne, construite sur les mécaniques d'AliExpress,
dont les produits sont dans de vraies boutiques près de chez vous. Chaque produit affiche son store
et sa distance. On paie avec PrelakayPay (rechargé par MonCash, NatCash ou carte), par MonCash,
NatCash, Visa ou Mastercard ; l'argent est bloqué jusqu'au retrait ou à la livraison, puis versé au
store. On récupère au comptoir avec un code ou un QR, ou un livreur partenaire apporte la commande.
Depuis l'étranger, on peut payer le panier d'un proche resté en Haïti.

**Une minute (pitch).** En Haïti, les meilleures boutiques sont souvent dans la rue d'à côté, mais
rien ne dit ce qu'elles ont en stock, et payer à distance fait peur : la carte bancaire est peu
utilisée, et on craint de payer sans rien recevoir. Prelakay répond aux trois : le catalogue des
stores en ligne avec leur distance, un paiement local (PrelakayPay, MonCash, NatCash) et un argent
protégé jusqu'à ce que l'article soit en main. Les stores sont vérifiés (une pièce au choix :
CIN, NIF ou passeport), notés sur leur comportement réel (Store Health Score) et les avis viennent d'achats réels.
La diaspora paie les courses de sa famille. Le pilote s'ouvre aux Cayes avec 20 à 30 stores, puis
le reste du pays.

**Accroche de marque ✅** : *« Cherchez-vous encore votre produit ? »* (`design-prelakay.md` §1).
**Phrase du README** : *« Les boutiques de votre ville, dans votre poche. »*

## Les fiches (à lire selon la tâche)

| Fiche | Contenu | Lire pour |
|---|---|---|
| [`references/01-produit.md`](references/01-produit.md) | Problème, solution, publics, parcours de bout en bout (acheteur, diaspora, store, admin), différences avec AliExpress | Tout texte qui explique le produit |
| [`references/02-fonctionnalites.md`](references/02-fonctionnalites.md) | Chaque fonctionnalité, par espace (acheteur, vendeur, admin), avec sa version | Savoir ce qu'on peut annoncer aujourd'hui |
| [`references/03-argent-et-regles.md`](references/03-argent-et-regles.md) | Paiement, argent protégé, commission, Coins, retraits, retours, litiges, Prelakay+, plans de store, pub, events — chiffres et statut | Toute phrase avec un chiffre ou une promesse |
| [`references/04-marque.md`](references/04-marque.md) | Nom, logo, couleurs, polices, ton, vocabulaire établi, mots interdits | Toute création visuelle ou texte |
| [`references/05-copywriting-marketing.md`](references/05-copywriting-marketing.md) | Maison des messages, messages par public, banque de titres, objections, structure de la landing, SEO, réseaux, e-mails, check-list | Landing, pubs, posts, e-mails, pitch |
| [`references/06-technique-et-feuille-de-route.md`](references/06-technique-et-feuille-de-route.md) | Domaines, branches, stack, versions V1 → V3, critères de succès, points ouverts | Deck, page « À propos », réponses aux questions techniques |
| [`references/07-video-et-montage.md`](references/07-video-et-montage.md) | Skills de montage vidéo à installer (cinetic, motionmaxxing, reanimate, whisperx, librosa-audio) : usage, commande, prérequis | Film de lancement, pub vidéo, sous-titres |

## Comment s'en servir

1. **Avant d'écrire** : lire cette page, puis la fiche du sujet. Pour la landing : 01, 03, 04 et 05.
2. **Pour chaque chiffre** : le retrouver dans la fiche 03 avec son statut. ⚠️ ou absent → pas de chiffre.
3. **Pour chaque fonctionnalité** : vérifier sa version (fiche 02). Une fonctionnalité de V1.1 ou plus
   s'annonce au futur (« bientôt », « prochainement »), jamais comme disponible.
4. **Pour le ton** : fiche 04 (vouvoiement, phrases courtes, verbes, aucun jargon, « argent protégé »).
5. **Avant de livrer** : la check-list en fin de fiche 05.

## Skills à combiner

- **Interface** (landing comprise) : `prelakay-subskills` (quel skill, dans quel ordre) puis `prelakay-ui`
  (règles validées) et `prelakay-elite` (patterns). Plan de la landing : `landing/PLAN.md`, `landing/SKILLS.md`.
- **Rédaction** : `marketing:draft-content` (gabarits par format), `marketing:content-creation`,
  `brand-voice:enforce-voice`, `design:ux-copy` (micro-texte), `marketing:email-sequence`,
  `small-business:social-content-engine`. Ces skills donnent la forme ; **cette fiche donne le fond** :
  si l'un d'eux propose un chiffre, un témoignage ou une promesse, on applique la règle d'or ci-dessus.
- **SEO** : `claude-seo:seo-page`, `claude-seo:seo-local` (Les Cayes, communes du Sud), `claude-seo:seo-schema`.
