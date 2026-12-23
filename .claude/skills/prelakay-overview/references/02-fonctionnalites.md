# 02 — Fonctionnalités, par espace et par version

Sources : `CHANGELOG.md`, `lib/config/release.ts`, `docs/dev/01-prd.md` §3, `CLAUDE.md` (21 nov. 2026).

**Règle des versions** : toute l'interface est construite dès la V1 ; seules les fonctionnalités de la
version en cours marchent en production, les autres affichent « À venir ». Le prototype de démo active
tout (sauf app native, sourcing, créole). **Pour un texte public, on annonce ce qui est en V1** ; le reste
au futur (« bientôt », « prochainement »), sans date.

| Version | Quand | Résumé |
|---|---|---|
| **V1** | Pilote (PWA complet visé fin décembre 2026) | Achat, retrait **et** livraison, PrelakayPay, argent protégé, avis, Coins, recherche vocale, Prelakay+ |
| **V1.x** | Au fil du pilote | Coupons, offres flash, events sans code, badges, parrainage (le programme ambassadeurs est retiré le 20 déc. 2026), Dispute Center complet, moteur de prix, plans de store, publicité (Boost compris), notifications ciblées, dashboard tech |
| **V1.1** | Après | **Prelakay Import** (sourcing international), mécaniques d'event avancées (🟡) |
| **V1.2** | Après | **Espace fournisseurs** (B2B) |
| **V2** | Phase 2 | Flotte de livreurs Prelakay + PWA livreur, **créole**, inscription par téléphone, comptes employés, recherche photo et code-barres (prod), dashboard financier plateforme |
| **V3** | Fin de feuille de route | **Application native Flutter** ; annonceurs extérieurs sur `ads.prelakay.com` (🟡) |

## Acheteur — `app.prelakay.com`

**V1 (annonçable)**
- Compte : e-mail + mot de passe ou Google, `@username` unique (3 suggestions), avatar, carnet d'adresses,
  paramètres, centre d'aide (FAQ cherchable), Mes avis, Mes questions, vus récemment, stores suivis, wishlist en listes.
- Découverte : accueil, Discovery, catégories (2 niveaux), recherche avec autocomplétion, **recherche vocale (français)**,
  filtres et tri, classement avec quota « Nouveaux sur Prelakay » (1 nouveau toutes les 4 positions, 🟡),
  **carte des stores** (Google Maps), stores physiques et virtuels.
- Fiche produit : galerie, caractéristiques à 3 axes, stock par combinaison, stock bas, « X vendus », avis vérifiés
  multi-critères avec réponse du store, questions publiques, politique de retour, itinéraire vers le store.
- Achat : panier multi-store, **retrait en magasin** (code 6 chiffres + QR, 3 jours, rappels), **livraison**
  (prix par commune), paiement PrelakayPay / MonCash / NatCash / Visa / Mastercard, argent protégé, reçu.
- **PrelakayPay** : recharge (MonCash, NatCash, Sogebank ; diaspora : Wise, Stripe, Meru — disponibilité
  déclarée par passerelle), paiement, **payer le panier d'un proche**, historique ; solde masqué par défaut.
- **Coins** : gagnés aux commandes, aux avis, au premier retrait, au retrait rapide ; utilisés au paiement.
- Après-vente : litige (3 jours, photo), retours au comptoir, remboursement sur PrelakayPay.
- **Prelakay+** (passé en V1 le 21 nov.) : abonnement acheteur, voir fiche 03.
- Liens partageables : produit, panier (payer / faire découvrir), store ; WhatsApp en priorité, QR des stores,
  images de partage générées pour chaque produit et store.
- Centre de messages par expéditeur (Prelakay, stores), notifications par catégorie.
- Pages publiques : Devenir partenaire de paiement, Devenir partenaire de livraison, Enregistrer son commerce ; « Inviter un ami » (`/invite`) pour le parrainage.

**Plus tard** : coupons et offres flash et events visibles (V1.x — actifs dans le prototype), parrainage (V1.x),
Prelakay Import (V1.1), créole (V2), recherche photo en production (V2), app native (V3).

## Store — `vendeur.prelakay.com`

**V1** : KYC et suivi du dossier, checklist « Prêt à vendre », produits (statuts : brouillon, modération,
actif, rupture, rejeté, archivé), commandes (préparer, prête, valider le retrait, annuler, non-retrait),
litiges (48 h), finances (solde, argent en attente, versements), avis et réponses, questions, messages,
notifications, statistiques (ventes, trafic, acheteurs, produits, opérations ; 7/30/90 jours), profil
du store, horaires, politique de retour, Store de confiance, partage du store (lien, QR).

**V1.x** : coupons, offres flash, participation aux events (« Événements ouverts »), **plans de store**,
**publicité** (Boost, emplacements, Store à la une), events créés par le store (plan + SHS ≥ 70).
**V2** : comptes employés.

## Admin — `admin.prelakay.com` (sans SEO)

Connexion e-mail + mot de passe + code à 6 chiffres, blocage 15 min après 5 échecs ; rôles **Superadmin,
Support, Finance, Marketing, TechAdmin**. Validation (KYC, produits, signalements, litiges), opérations
(stores, utilisateurs, commandes, livraisons, partenaires), contenu (bannières, catégories et gabarits,
notifications), **events sans code** (éditeur en 5 onglets, double validation, budget, alerte à 80 %,
arrêt à 100 %), règles d'argent datées, publicité (file de validation Marketing), Prelakay Import
(produits choisis par les admins), **dashboard tech** (incidents, consommation des offres gratuites,
assistant IA qui conseille sans piloter), journal d'activité. Interrupteur « Superadmin Super » (valide seul,
journalisé) / « Superadmin » (double validation, défaut).

## Prelakay Import — sourcing international (V1.1, ✅ principe, détails ⚠️)

Prelakay achète pour le client sur des boutiques étrangères (Shein, AliExpress, Amazon, Temu…) ; le client
voit un produit Prelakay avec un **prix tout compris** (produit + taxes + livraison jusqu'en Haïti).
Décidé : achat manuel un peu automatisé, fiches avec images et variantes, lien d'achat invisible pour
l'acheteur, suivi dans la commande (poids estimé, position, jours restants), demande sur lien,
**acompte puis solde**, article gardé 7 jours, catégories interdites, **plafond 150 USD**, Prelakay
principal sur l'import. ⚠️ Ouverts : **grille du prix tout compris** (8.4), **badges de marque**
[SHEIN]… (vérification juridique). → Ne jamais citer une marque étrangère comme partenaire.

## Espace fournisseurs (V1.2) — `fournisseurs.prelakay.com`

Bouton « Ouvrir un compte Fournisseur » ; pièces : identité, photo, patente. Le store commande par panier,
avec minimum de commande et paliers de prix ; le fournisseur livre avec son livreur ; paiement par le
wallet. Modules : commandes des stores, commandes récurrentes, bons de commande PDF, prix par store,
conditionnements, prix public conseillé (prix public ≥ conseillé), tournées avec preuve de remise,
ruptures chez les stores clients, store virtuel de vente au public, équipe avec rôles.

## Notifications (V1 pour l'essentiel)

App (in-app + push), **e-mail** (Resend ; codes de connexion par e-mail), **WhatsApp à sens unique**
(chaque message renvoie à l'app ; codes de retrait et de livraison), SMS jamais automatisé.
Plafond **2 messages promotionnels par semaine**, heures calmes **22 h – 5 h**, alerte avant toute fin
(abonnement, offre). Les commandes, PrelakayPay et le compte sont toujours reçus.
