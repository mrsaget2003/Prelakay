# 05 — Copywriting et marketing

Écrit avec la méthode de `marketing:draft-content` (gabarits par format) et les règles de la fiche 04.
Tout ce qui suit est **proposition de texte** : les titres, slogans et formulations sont des options à
choisir par Marc, pas des décisions. Les **faits** qu'ils contiennent, eux, viennent des fiches 01 à 03.

## 1. Maison des messages

**Promesse (le toit)** : *Les boutiques de votre ville, dans votre poche — et votre argent protégé
jusqu'à ce que vous ayez l'article en main.*

**Cinq piliers** (dans cet ordre d'importance) :

| Pilier | Message | Preuve (un mécanisme, jamais un chiffre d'usage) |
|---|---|---|
| **1. Près de chez vous** | Ce que vous cherchez est peut-être dans la rue d'à côté. | Chaque produit affiche son store et sa distance ; carte des stores. |
| **2. Argent protégé** | Vous payez, mais le store n'est payé qu'après le retrait ou la livraison. | Argent bloqué jusqu'au retrait ; remboursement sur PrelakayPay ; Prelakay rembourse même si le store refuse. |
| **3. Retrait ou livraison** | Passez au comptoir avec votre code, ou faites-vous livrer. | Code 6 chiffres + QR ; 3 jours pour passer ; livraison par commune. |
| **4. Payer sans liquide, même de loin** | PrelakayPay en gourdes, MonCash, NatCash, carte. Depuis l'étranger, payez le panier d'un proche. | Panier partagé « Me le faire payer » ; recharge depuis l'étranger. |
| **5. Des stores vérifiés, des avis vrais** | Chaque store est vérifié ; chaque avis vient d'un achat réel. | KYC (une pièce au choix : CIN, NIF ou passeport) ; avis après retrait seulement ; Store de confiance ; SHS. |

**Ennemi commun (sans nommer de concurrent)** : se déplacer pour rien, payer sans recevoir, ne pas savoir
qui a le produit.

## 2. Messages par public

### Acheteur en Haïti
- **Douleur** : on tourne en ville pour trouver un article ; on n'ose pas payer d'avance ; on ne connaît pas la boutique.
- **Promesse** : trouvez le produit, voyez où il est, payez sans risque, récupérez-le quand vous passez.
- **Formule** : AIDA (hero) puis FAB (fonctionnalité → avantage → bénéfice) sur les cartes.
- **CTA** : « Ouvrir l'application » · « Chercher un produit ».
- **Objections** : « Et si le store ne me donne pas l'article ? » → l'argent n'est versé au store qu'après le retrait ;
  sinon remboursement sur PrelakayPay. « Je n'ai pas de carte » → MonCash, NatCash, PrelakayPay.
  « Je n'ai pas le temps de passer » → livraison. « Il faut télécharger une app ? » → elle s'ouvre dans le navigateur
  et s'installe en un geste, légère en 4G.

### Diaspora
- **Douleur** : envoyer de l'argent sans savoir s'il sert aux courses ; les sites étrangers ne livrent pas simplement en Haïti.
- **Promesse** : payez directement le panier de votre proche, dans une boutique près de chez lui ; il retire avec son code.
- **Formule** : BAB (avant : transfert + incertitude / après : panier payé, article retiré / pont : le panier partagé).
- **CTA** : « Payer le panier d'un proche » · « Découvrir PrelakayPay ».
- **Objections** : « Comment je sais que c'est utilisé pour ça ? » → vous payez un panier précis, pas un montant libre.
  « Ma carte étrangère marche ? » → recharge par Wise, Stripe, Meru ou carte Visa/Mastercard (selon les passerelles ouvertes).
- **Futur (au futur seulement)** : Prelakay Import — « bientôt, des produits de l'étranger, prix tout compris, livrés en Haïti ».

### Commerçant (store)
- **Douleur** : clients qui ne savent pas ce que vous avez ; appels et messages pour rien ; peur des impayés ; aucun chiffre.
- **Promesse** : votre catalogue en ligne, des commandes déjà payées, préparées à l'avance, retirées au comptoir.
- **Formule** : PAS (problème → agitation → solution), puis la liste « gratuit pour toujours » vs « plans ».
- **Faits forts** : vendre est **gratuit** (compte Free) ; **3 mois sans commission au lancement** ; ensuite 2,5 à 5 % selon
  la catégorie, seulement quand vous vendez ; paiement garanti, versé 24 h après le retrait pour un Store de confiance (3 jours sinon) ;
  la confiance ne s'achète pas : elle se gagne (SHS), donc un petit store sérieux passe devant un gros store négligent.
- **CTA** : « Enregistrer mon commerce » (→ `app.prelakay.com/fr/…`, flux de connexion ⚠️ à confirmer, `landing/PLAN.md` §2).
- **Objections** : « Combien ça coûte ? » → rien pour vendre ; une commission seulement sur les ventes, et pas pendant 3 mois.
  « Je ne suis pas à l'aise avec la technologie » → l'Espace vendeur marche au téléphone ; une checklist guide les premiers pas.
  « Et si l'acheteur ne vient pas ? » → frais de restockage (5 %, plafonnés à 250 HTG) reversés au store ; le premier non-retrait d'un acheteur est gratuit.
  « Quels papiers ? » → une pièce au choix (CIN, NIF ou passeport) et son numéro ; réponse sous 5 jours ouvrés.

### Partenaires de paiement / de livraison, parrainage
- Reprendre les mini-landings existantes (`/partenaires/paiement`, `/partenaires/livraison`,
  `components/proto/landing.tsx`, FAQ dans `data/faq/`). **Aucun montant, aucune condition commerciale** : ils sont ouverts.
- Parrainage (« Inviter un ami ») : **100 Coins + 0,5 %** des commandes finalisées du filleul ; le programme ambassadeurs est retiré (20 déc. 2026).

## 3. Banque de titres (propositions)

**Hero (acheteurs)**
1. Les boutiques de votre ville, dans votre poche.
2. Cherchez-vous encore votre produit ? *(accroche de marque ✅)*
3. Trouvez-le près de chez vous. Payez sans risque.
4. Commandez en ligne, retirez au comptoir.
5. Votre argent reste protégé jusqu'à ce que l'article soit dans vos mains.

**Sous-titre type** : « Commandez auprès des commerces près de chez vous, retirez au comptoir ou faites-vous livrer.
Votre argent reste protégé jusqu'à ce que vous ayez votre article en main. »

**Diaspora** : « Payez les courses de votre famille, sans envoyer d'argent. » · « De Montréal ou de Miami, payez le panier
d'un proche aux Cayes. » *(n'écrire une ville du pilote que si l'offre y est ouverte)*

**Stores** : « Vos clients vous cherchent en ligne. Soyez là. » · « Vendez en ligne. Encaissez sans risque. Gardez votre comptoir. » ·
« Gratuit pour vendre. 3 mois sans commission. »

**Confiance** : « Pas d'avis sans achat. » · « Un store est payé quand vous avez l'article. » · « La confiance ne s'achète pas sur Prelakay. Elle se gagne. »

Règles : 5 à 9 mots pour un titre ; un seul bénéfice par titre ; verbe d'action ; vouvoiement ; pas de point
d'exclamation en série ; pas de jeu de mots qui oblige à réfléchir.

## 4. Structure de la landing `www.prelakay.com` (proposition)

Base : `landing/PLAN.md` (pages, SEO, blog, marque) + `prelakay-elite` B.4 (Stripe-style) + `prelakay-ui` § 1 ter
(gabarit validé des pages vitrines). **Une idée par section, un CTA principal répété.**

1. **Nav** : logo · Acheteurs · Stores · Diaspora · Aide · [Ouvrir l'application]. Bordure au défilement, pas de fond coloré.
2. **Hero** : titre (§3), sous-titre, CTA « Ouvrir l'application » + secondaire « Vendre sur Prelakay » ; visuel = **l'app réelle**
   dans un téléphone (captures `_README/assets/`), pas une photo de stock. Desktop immersif, mobile sobre.
3. **Comment ça marche** (3 étapes) : Cherchez → Payez (argent protégé) → Retirez ou faites-vous livrer.
4. **Les quatre atouts** (README) : Retrait en magasin · PrelakayPay · Livraison · Les stores près de vous — une illustration et une phrase chacun.
5. **Argent protégé**, expliqué en une frise : vous payez → l'argent est bloqué → vous retirez → le store est payé. Moment fort de la page.
6. **Diaspora** : bandeau « Payer le panier d'un proche » (photo humaine, choisie en la regardant).
7. **Pour les stores** : PAS + les faits forts + « Enregistrer mon commerce ». Plans seulement quand la V1.x est ouverte.
8. **Preuve** : **vide tant qu'elle n'existe pas.** Ensuite : vrais témoignages tirés de Supabase (Phase 11bis), nom du store réel avec accord.
   Ne jamais remplir avec des chiffres ou des citations inventés.
9. **FAQ** (données structurées `FAQPage`), tirée de `data/faq/buyer-faq.json` et `seller-space-faq.json`.
10. **CTA final** + **pied de page** (fond lagon-900) : légal, réseaux (`data/social.json`), Documentation, Marque, © Prelakay LLC.
    Lieu : « Haïti » ; « Les Cayes » seulement si on parle du pilote.

**Mobile** : CTA toujours visible, une colonne, pas de parallax (4G). **Desktop** : un ou deux moments riches maximum.

**Page de prix des plans de store — devis à composer** 🟡 (idée de Marc, 20 déc. 2026, **non décidée**) : un curseur ou un tableau où
le commerçant coche ce dont il a besoin (produits, employés, statistiques, clics de mise en avant, tokens d'IA…) et voit le prix
monter au fur et à mesure — il compose sa formule. Tant que ce n'est pas décidé, la page de prix suit la grille fixe des plans v2
(`docs/specs/PLAN-STORE.md`) ; aucun prix composé ne s'affiche.

## 5. SEO (propositions de mots-clés, à valider avec les données de recherche)

- Marque : « Prelakay », « Prelakay », « PrelakayPay ».
- Acheteurs : « acheter en ligne Haïti », « boutique en ligne Haïti », « magasin Les Cayes », « payer avec MonCash en ligne »,
  « retrait en magasin Haïti », « livraison Les Cayes ».
- Diaspora : « payer les courses de sa famille en Haïti », « envoyer des courses en Haïti », « acheter pour un proche en Haïti ».
- Stores : « vendre en ligne Haïti », « mettre sa boutique en ligne Haïti », « marketplace haïtienne ».
- Title ≤ 60 caractères, meta description ≤ 155, un H1 par page, alt texte sur chaque image, OG 1200 × 630.
- Données structurées : `Organization` partout, `FAQPage`, `Article` (blog), `LocalBusiness` pour les stores (app).
- Exemple — **title** : « Prelakay — les boutiques de votre ville, en ligne » ; **description** : « Commandez auprès des
  commerces près de chez vous, payez par PrelakayPay ou MonCash, retirez au comptoir ou faites-vous livrer. Argent protégé. »

## 6. Réseaux sociaux, pubs, e-mails, WhatsApp

- **Réseaux** (Instagram, X — @prelakay) : un post = un bénéfice ; montrer de vrais stores (avec accord), de vrais
  produits, l'écran réel. Pas plus de 3 hashtags utiles (#Haiti #LesCayes #Prelakay). Créole : pas avant la v2 (sauf le nom).
- **Pubs payantes** : pas avant la preuve de rétention des stores pilotes (PRD §4). D'ici là : réseaux propres, parrainage, bouche-à-oreille.
- **E-mails** (Resend) : objet ≤ 45 caractères, une action par e-mail, bouton « verbe + objet ». Promotions : 2 par semaine au plus,
  jamais entre 22 h et 5 h (heure d'Haïti), lien de désinscription.
- **WhatsApp** : à sens unique, court, chaque message renvoie à l'app ; jamais de code de connexion par WhatsApp.
- **Alerte avant la fin** : toute offre à durée a son rappel (≥ 3 mois : 1 mois avant ; 1-3 mois : 1 semaine ; 1 semaine-1 mois : 2 jours ; < 1 semaine : 24 h).

## 7. Micro-texte (dans l'app)

- Boutons : « verbe + objet » (« Ajouter au panier », « Retirer ma commande », « Recharger »). Pas « OK », pas « Valider » seul.
- États vides : une phrase chaleureuse + une action. Erreurs : ce qui s'est passé + quoi faire (« Réessayez »).
- Toasts : la première phrase est le titre ; pas de toast si le résultat se voit à l'écran.
- Pas de phrase d'explication évidente (l'utilisateur sait se servir d'une marketplace).

## 8. Check-list avant de livrer un texte

- [ ] Chaque chiffre est ✅ dans la fiche 03 (ou accompagné de « à partir de », ou retiré).
- [ ] Aucune preuve sociale, statistique, citation ou logo inventé ; aucun superlatif invérifiable.
- [ ] Chaque fonctionnalité citée est en V1 ; sinon au futur, sans date.
- [ ] Vouvoiement ; phrases courtes ; verbes ; aucun jargon ; « argent protégé » (pas « escrow ») côté acheteur.
- [ ] Termes établis respectés (Coins, PrelakayPay, Store de confiance, SHS…) ; pas de « points de fidélité ».
- [ ] Pas de « livraison gratuite » sans condition ; pas de « paiement à la livraison » ; pas de marque étrangère présentée comme partenaire.
- [ ] Les Cayes cité seulement quand c'est le sujet ; sinon Haïti.
- [ ] Un CTA principal clair, répété ; il mène à une adresse qui existe.
- [ ] Mobile : lisible à 360 px, titre sans retour à la ligne absurde.
- [ ] Le texte est rangé dans `data/` s'il doit être modifiable (FAQ, réseaux, documents), pas en dur dans le code.
