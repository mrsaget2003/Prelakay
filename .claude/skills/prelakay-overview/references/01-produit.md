# 01 — Le produit, de A à Z

Sources : `docs/dev/01-prd.md` §1-2, `docs/dev/02-app-flow.md` §2, `PRODUCT.md`, `README.md`, `CLAUDE.md`.

## 1. Le problème

- **En Haïti, l'achat en ligne n'a pas de canal structuré et fiable.** La carte bancaire est peu
  utilisée ; payer à distance, c'est risquer de payer sans recevoir.
- **Les boutiques existent, mais restent invisibles en ligne** : rien ne dit ce qu'elles ont en
  stock, à quel prix, ni à quelle distance. On se déplace pour rien, on appelle, on demande sur WhatsApp.
- **La diaspora veut aider sa famille concrètement** (courses, équipement), mais envoyer de l'argent
  ne garantit pas l'usage ni le bon prix, et les plateformes étrangères (AliExpress, Amazon, Shein)
  ne livrent pas simplement en Haïti.
- **Les commerçants** n'ont ni vitrine en ligne, ni paiement à distance sûr, ni données sur ce que
  cherchent leurs clients.

## 2. La réponse

Une **marketplace géolocalisée** sur les mécaniques d'AliExpress (catalogue, fiches, avis, coupons,
events, Coins), adaptée à Haïti sur cinq points documentés (règle 7 de `CLAUDE.md`) :

1. **Les stores sont de vraies boutiques, géolocalisées** : chaque produit affiche son store et sa
   distance ; une carte montre ce qui est disponible autour de soi. Les stores peuvent aussi être virtuels.
2. **Retrait en magasin (Click & Collect)** : on commande, le store prépare, on passe au comptoir
   avec un **code à 6 chiffres + QR**. **Et livraison dès le lancement** (✅ 10 nov. 2026), au choix, par store.
3. **PrelakayPay** (le wallet, nom ✅ du 20 nov. 2026) en gourdes, rechargé par MonCash, NatCash ou
   carte ; et paiement direct par MonCash, NatCash, Visa, Mastercard.
4. **L'argent est protégé** (côté technique : escrow) : bloqué jusqu'au retrait ou à la livraison,
   puis versé au store. Remboursement toujours sur PrelakayPay.
5. **L'angle diaspora** : payer le panier d'un proche depuis l'étranger (lien de panier partagé),
   recharger depuis l'étranger (Wise, Stripe, Meru) ; et en V1.1, **Prelakay Import** (sourcing
   international, prix tout compris) — voir fiche 02.

**La confiance est vérifiée, pas déclarée** : stores vérifiés (KYC : identité, une pièce au choix : CIN, NIF ou passeport),
avis seulement après un achat réel, **Store Health Score (SHS)** calculé sur le comportement, badge
**Store de confiance**, litiges arbitrés par Prelakay.

## 3. Les publics

| Public | Qui | Ce qu'il veut | Ce que Prelakay lui donne |
|---|---|---|---|
| **Acheteur** (`@username`) | D'abord aux Cayes et dans le Sud, puis tout le pays ; mobile, connexion parfois lente | Trouver un produit près de lui, payer sans risque, ne pas se déplacer pour rien | Catalogue avec distance, argent protégé, retrait ou livraison, Coins |
| **Diaspora** | Haïtiens à l'étranger (États-Unis, Canada, France, Chili…) | Payer les courses d'un proche, sans que l'argent soit détourné | Payer le panier partagé d'un proche, recharge depuis l'étranger, le proche retire en boutique |
| **Store** (profil Business, nommé par son store) | Commerçant physique ou virtuel, majeur, avec CIN, NIF ou passeport | Vendre plus, être trouvé, être payé sans risque | Vitrine gratuite, commandes préparées à l'avance, paiement garanti, statistiques, outils payants (plans) |
| **Partenaire de paiement** | Opérateurs, banques, services de transfert | Volume, intégration | Page « Devenir partenaire de paiement » + candidature |
| **Partenaire de livraison** | Livreurs, flottes (18 ans minimum) | Courses régulières, paiement rapide | Paiement par course sur son wallet à la livraison confirmée ; page de candidature |
| **Parrain** (tout acheteur) | Celles et ceux qui invitent leurs proches | Coins, part des achats des filleuls | Parrainage 4.4 (`/invite`) : 100 Coins + 0,5 % des commandes finalisées du filleul — **remplace le programme ambassadeurs, retiré le 20 déc. 2026** |
| **Fournisseur** (V1.2) | Grossistes | Vendre aux stores | Espace B2B sur `fournisseurs.prelakay.com` : paniers, minimums, paliers de prix |
| **Admin** | Superadmin, Support, Finance, Marketing, TechAdmin | Piloter, modérer, arbitrer | Console admin avec rôles, double validation des décisions d'argent |

## 4. Les parcours, de bout en bout

### Acheteur — premier achat
1. Ouvre `app.prelakay.com` (une PWA : s'installe depuis le navigateur, tient en 4G ordinaire).
   Sans compte, il peut consulter **10 fiches produit par jour** (✅ 4.6), puis on l'invite à créer un compte.
2. Inscription : e-mail + mot de passe, ou Google. Rien de non indispensable demandé. Un `@username` unique.
3. Accueil : bannières, ligne d'avantages, catégories en photos rondes, **offres flash**, Près de vous,
   Nouveaux sur Prelakay, Prêts à retirer aujourd'hui, Pour vous.
4. Cherche : texte (autocomplétion), **voix** (français, V1), **photo** (analyse par Gemini côté serveur).
   Filtres prix, distance, note, disponibilité ; tri. Discovery (onglet du bas). Carte des stores.
5. Fiche produit : galerie, caractéristiques (jusqu'à 3 axes : couleur, taille…), stock par combinaison,
   avis vérifiés, questions publiques avec réponse du store, store et distance, coupons du store.
6. Panier multi-store → paiement : **retrait ou livraison, store par store** ; adresse depuis le carnet ;
   un coupon par commande ; Coins utilisables (≤ 10 % du panier) ; payer par PrelakayPay, MonCash,
   NatCash, Visa, Mastercard. L'argent est protégé.
7. **Retrait** : le store prépare (Reçue → En préparation → Prête pour retrait). Notification avec code et
   QR et itinéraire. 3 jours pour passer, rappels J+1 et J+2. Le store scanne → « Retirée ».
   **Livraison** : Reçue → En préparation → Remise au livreur → En route → Livrée, code de livraison
   donné au livreur, photo à la remise.
8. Après : reçu, avis (+25 Coins), Coins de la commande (+50), litige possible 3 jours (photo exigée),
   retour au comptoir sous 3 jours (selon la politique de la catégorie).

### Diaspora — payer pour un proche
Le proche remplit son panier et le partage (« Me le faire payer ») ; le lien s'ouvre chez la personne
à l'étranger, qui paie (recharge PrelakayPay ou carte). Le proche retire en boutique avec son code.
Variante : « Le faire découvrir » (partager un panier pour qu'un autre l'ajoute au sien).

### Store — de l'inscription à la première vente
1. Compte acheteur → « Enregistrer son commerce » : nom, prénom, date de naissance (≥ 18 ans), une pièce (CIN, NIF ou passeport),
   pièce d'identité recto/verso. Dossier : Reçu → En vérification → Approuvé / Rejeté (motif).
   Délai de vérification : 5 jours ouvrés (✅ 20 nov.).
2. Approuvé → **Espace vendeur** (`vendeur.prelakay.com`, structure du Seller Center AliExpress),
   checklist « Prêt à vendre » : premier produit, politique de retour, moyen de versement.
3. Produits (statuts, photos, caractéristiques, stock par combinaison, délai de préparation et mode
   retrait/livraison **par produit**), commandes à préparer, validation du retrait par code ou scan,
   litiges (réponse sous 48 h), avis, questions, messages, statistiques, finances (solde, argent en attente,
   versements MonCash / NatCash / Sogebank), marketing (coupons, offres flash, events, pub), plans.
4. Paiement libéré **24 h** après le retrait pour un Store de confiance, **3 jours** sinon.

### Admin
Validation des dossiers (KYC), modération des produits, signalements, litiges escaladés, stores
(confiance, avertissement, suspension), utilisateurs, commandes, bannières, events sans code,
notifications ciblées, règles d'argent datées (commission, change, livraison par commune, seuils),
publicité, partenaires, dashboard tech. Décisions d'argent en **double validation** (sauf mode
« Superadmin Super », journalisé).

## 5. Prelakay vs AliExpress (pour les pitchs)

| Ce qu'on reprend d'AliExpress | Ce qui change pour Haïti |
|---|---|
| Fiches produit, caractéristiques, avis, questions | Le produit est **dans une boutique proche**, avec sa distance |
| Coupons, offres flash, events, Coins | **Retrait au comptoir** avec code/QR ; livraison locale par commune |
| Plans et publicité pour les vendeurs | **PrelakayPay en gourdes**, MonCash, NatCash ; remboursement sur le wallet |
| Abonnement acheteur (Saver → **Prelakay+**) | **Payer le panier d'un proche** depuis l'étranger |
| Seller Center (→ Espace vendeur) | Stores vérifiés par CIN, NIF ou passeport, **SHS** sur le comportement réel |
| — | V1.1 : **Prelakay Import** (on achète à l'étranger pour vous, prix tout compris) |

## 6. Ce que Prelakay n'est pas (à ne pas écrire)

- Pas un service de transfert d'argent ; PrelakayPay est un wallet **semi-fermé** (on paie sur Prelakay).
- Pas de paiement à la livraison (non retenu, 12 nov.) ; pas de paiement en liquide au comptoir.
- Pas de « Buy Box » : chaque store a sa propre fiche (modèle AliExpress).
- Pas d'IA générative mise en avant auprès des acheteurs (l'IA sert en coulisses : recherche photo,
  aide à la rédaction des stores, dashboard tech).
- Pas encore d'application native (Flutter en V3) : c'est une app web qui s'installe.
