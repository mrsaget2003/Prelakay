# 03 — Argent et règles : chiffres et statuts

Sources : `CLAUDE.md` (20-21 nov. 2026), `lib/config/business.ts`, `docs/specs/PLAN-STORE.md`,
`docs/specs/PUBLICITE.md`, `docs/openQuestions.md`.

Légende : ✅ décidé · 🟡 valeur de départ / proposition, **réglable dans l'admin** · ⚠️ ouvert.
**Dans un texte public** : ✅ peut s'écrire ; 🟡 seulement avec « à partir de », « au lancement » ou sans
chiffre ; ⚠️ jamais.

## Devise et paiement

| Règle | Statut |
|---|---|
| Tout en **HTG** (gourdes), devise affichée sur chaque montant ; USD optionnel ; taux de change fixé par les admins | ✅ |
| Moyens de paiement : **PrelakayPay, MonCash, NatCash, Visa, Mastercard** | ✅ |
| Recharge PrelakayPay : MonCash, NatCash, Sogebank ; diaspora : Wise, Stripe, Meru | ✅ (disponibilité de chaque passerelle déclarée dans un `.json`) |
| **Aucun frais de paiement visible pour l'acheteur** | ✅ |
| Paiement à la livraison / en liquide au comptoir | ❌ non retenu |
| L'argent n'est ni placé ni utilisé : compte séquestre dédié, rapproché chaque jour | ✅ |
| Remboursement : **toujours sur PrelakayPay**, quel que soit le moyen d'origine | ✅ |
| Cadre BRH (réponse écrite) | 🟡 plus tard — ne pas écrire « agréé BRH » |

## Argent protégé (escrow)

- L'argent est bloqué **jusqu'au retrait ou à la livraison**, quel que soit le moyen de paiement. ✅
- Versé au store **24 h** après le retrait (Store de confiance) ou **3 jours** après. ✅ Suspendu en cas de litige. ✅
- Le store ne touche jamais l'argent avant la fin du délai de réclamation. ✅
- **Côté acheteur, on dit « argent protégé », jamais « escrow ».** Le mot « escrow » est réservé aux stores et à l'admin.

## Retrait, non-retrait, livraison

| Règle | Valeur | Statut |
|---|---|---|
| Délai pour retirer | 3 jours, rappels J+1 et J+2 | ✅ |
| Code de retrait | 6 chiffres + QR | ✅ |
| Non-retrait : frais de restockage | 5 % plafonnés à 250 HTG, reversés au store ; **premier non-retrait gratuit** | ✅ |
| Après 7 jours | commande annulée ; Prelakay garde les frais, **le reste revient en crédit PrelakayPay** | ✅ |
| Entre le 3e et le 7e jour | — | ⚠️ (1.2) |
| Prix de la livraison | **par commune**, fixé dans l'admin | ✅ principe ; montants 🟡 |
| Livraison gratuite | quand la commission de la commande couvre son prix ; **pas pendant les 3 mois sans commission** | ✅ → ne jamais écrire « livraison gratuite » sans condition |
| Échec de livraison | 2 tentatives, puis retrait en magasin 3 jours, puis annulation | ✅ |
| Livreur | payé par course sur son wallet, à la livraison confirmée | ✅ (montant ⚠️) |

## Retours et litiges

- Retour **au comptoir sous 3 jours**, remboursement sur PrelakayPay ; politique de retours **par catégorie**. ✅
- **Prelakay rembourse toujours l'acheteur**, même si le store refuse (puis se retourne vers le store). ✅
- Litige : 3 jours après réception, motif, **photo obligatoire** (non conforme, endommagé) ; le store répond sous 48 h ;
  sinon escalade à un admin. ✅ Anti-fraude : photo du livreur à la remise, revue manuelle au-delà de 2 litiges en 90 jours. ✅
- Annulation par l'acheteur avant la préparation : oui. ✅

## Commission (ce que paient les stores)

- **Un taux par catégorie, entre 2,5 et 5 %** ✅ ; taux exacts par catégorie ⚠️ (saisis dans l'admin).
- **3 mois sans commission au lancement** ✅ — argument fort pour recruter les stores.
- Base : prix après les remises **financées par le store** ; jamais sur la livraison ni une taxe. ✅
- Un plan de store ne change **ni la commission ni le SHS**. ✅
- Taux propre à un store (jusqu'à 0) : Superadmin seulement. ✅
- Vendre est gratuit (compte **Free**) ✅. Retrait des gains : frais réels du prestataire affichés avant, un retrait gratuit par semaine si la trésorerie le permet ✅.

## Coins

| Règle | Valeur | Statut |
|---|---|---|
| Valeur | **100 Coins = 10 HTG** | ✅ |
| Utilisation | au plus **10 % du panier**, débités à la commande, recrédités à l'annulation | ✅ |
| Expiration | 3 mois | ✅ |
| Par commande | 50 Coins | ✅ |
| Par avis | 25 Coins | ✅ |
| Bienvenue | 50 Coins, **après le premier retrait** | ✅ |
| Retrait rapide | +10 Coins si retrait dans les 24 h | ✅ |
| Parrainage | **100 Coins + 0,5 % de chaque commande finalisée du filleul** (pris sur la commission), transférable vers le wallet | ✅ mécanisme ; anti-abus ⚠️ ; activable dans l'admin |
| Cashback | = Coins, non retirable | ✅ |
| Points de fidélité | **retirés** (seuls les Coins restent) ; terme réservé | ✅ |
| Dessin | la pièce dessinée (or + étoile), **jamais de « $ »** | ✅ |

## Coupons, offres, events

- **Un coupon par commande** ✅ ; plafond facultatif à la création (ex. −10 %, plafonné à 1 000 HTG) ✅.
- Offres flash 24 h (seuil de SHS) ; events configurables : remise store, coupon, livraison offerte, mise en
  avant, exonération de commission, participation payante, éligibilité (SHS ≥ 70 / 80 par défaut) ✅.
- Prix de référence d'une promo = **le plus bas des 30 derniers jours** (pas de fausse promo) ✅.
- Garde-fou « zéro perte » ; budget de Prelakay : alerte à 80 %, arrêt à 100 % ✅.
- Dans les textes d'event, **les stores participants ne sont pas nommés** ✅.

## Confiance

- **Store Health Score (SHS)**, sur 90 jours : retrait 35 %, avis 25 %, préparation 15 %, réponse 10 %, litiges perdus 15 %. ✅
- **Store de confiance** : SHS ≥ 80 et 20 retraits ; perdu sous 70 pendant 2 semaines ; seuils réglables. ✅
- **Un plan payant n'achète jamais la confiance** (ni SHS, ni badge, ni classement naturel). ✅
- Avis : seulement après un achat réel (commande retirée ou livrée). ✅

## Prelakay+ (acheteurs, V1)

| | Valeur | Statut |
|---|---|---|
| Prix | **1 500 HTG / mois** (barré 2 000), 15 000 HTG / an (2 mois offerts) | 🟡 PLAN-STORE §6 (PRD : 1 500 HTG) |
| 3 coupons par mois | 3 × 400 HTG sur une commande dès 5 000 HTG (3 × 300 pendant les 3 mois à 0 %) | 🟡 |
| Coins | ×1,5 | 🟡 |
| Events | accès anticipé 24 h, events exclusifs | 🟡 |
| Badge or | oui | ✅ |
| Livraison gratuite | **non** | ✅ — ne jamais l'écrire |
| Remises sur Prelakay Import | 5 % | ⚠️ [À CONFIRMER] avec Finance |

Paiement par PrelakayPay ; renouvellement à date anniversaire ; résiliation à tout moment.

## Plans de store (V1.x)

Prix de départ de Marc (20 nov.), saisis en USD, **convertis en HTG** au taux de l'admin, modifiables. Annuel = 2 mois offerts.

| | Free | Commerce | Business | Business+ |
|---|---|---|---|---|
| Prix barré (ancrage) | — | ~~25 $~~ | ~~50 $~~ | ~~100 $~~ |
| Mensuel | 0 | **20 $** | **35 $** | **95 $** |
| Annuel | 0 | 200 $ | 350 $ | 950 $ |
| Pour qui | le store qui commence | le petit commerce qui veut être vu | le store qui vend chaque jour | le store qui pilote avec des données |
| Produits actifs | 20 | 100 | 500 | illimité (raisonnable) |
| Statistiques | ventes et retraits 30 j | + visites, conversion, 90 j | + produits vus, paniers, heures de pointe, 12 mois | + quartiers (agrégés), comparaison catégorie, exports |
| Données de marché | — | — | recherches populaires de la commune | + **recherches sans résultat** de la commune |
| Clics de mise en avant / mois | 0 | 100 | 400 | 1 500 |
| Réduction pub | — | — | −10 % | −20 % |

Quotas détaillés (photos, employés, IA, annonces, events) : `docs/specs/PLAN-STORE.md` §3 (🟡).
L'effet d'ancrage doit être **honnête** : le prix barré est le vrai prix après l'offre de lancement.
« Le plus choisi » seulement quand c'est vrai ; d'ici là, « Conseillé ». Données de marché toujours
agrégées (≥ 20 acheteurs), jamais une personne identifiable.

## Publicité (stores seulement jusqu'à la V3)

**Boost** (un produit, au clic, « Sponsorisé », une carte sur 10 dans la recherche et Discovery),
**Emplacement** (bannière à la semaine : carrousel de l'accueil au plus 1 sur 4, bannière du profil),
**Store à la une** (un par semaine pour toute la plateforme au pilote). Validation par le Marketing
(refus motivé et remboursé). Au plus une pub visible par écran, la même au plus 3 fois par jour.
**Jamais** dans le panier, le paiement, les commandes, PrelakayPay, les Coins, les messages, l'aide.
Prix 🟡 (admin).
