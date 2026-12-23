# 04 — Marque : nom, logo, couleurs, polices, ton, vocabulaire

Sources : `docs/design-prelakay.md` v1.1 (prévaut), `CLAUDE.md`, `.claude/skills/prelakay-ui`.

## Nom

- **Prelakay** (avec accent) dans les textes. Le **wordmark** du logo s'écrit « Prelakay » (sans accent) :
  on ne le recompose jamais en texte, on utilise le fichier.
- Sens : lecture du créole *pre lakay*, « près de chez soi » — la promesse de proximité est dans le nom.
  ⚠️ Aucun document du dépôt ne l'écrit : à confirmer par Marc avant de l'utiliser dans un texte public.
- **PrelakayPay** (le wallet, nom ✅ 20 nov.) : en police Surgena, « Prelakay » et « Pay » **jamais de la même
  couleur** (lagon + noir, lagon + blanc, blanc + noir selon le fond). En texte courant : « PrelakayPay ».
- **Prelakay+** (abonnement acheteur), **Prelakay Import** (sourcing), **Prelakay Commerce / Business / Business+** (plans de store).
- Société : **Prelakay LLC**. Réseaux : Instagram et X, **@prelakay** (`data/social.json`).

## Logo

- **Full logo** (icône « panier qui marche » + wordmark) = logo principal (site, app, documents).
- Icône seule : `secondary-logo-*` quand seul l'icône tient ; `logo-primary-*` pour favicon et icônes d'app.
- Combinaisons : lagon sur blanc (défaut) · blanc sur lagon (`#0e6b74` ou `#052a2e`) · blanc sur noir.
  Jamais noir sur lagon, jamais l'ancien orange, jamais d'ombre ni de recoloration.
- Tailles minimales : 32 px de haut avec wordmark, 24 px pour l'icône seule. Fichiers : `public/logo/`, `_README/assets/`.
- La **mascotte** est réservée à la landing page.

## Couleurs (60 / 30 / 10)

| Rôle | Couleur | Poids |
|---|---|---|
| Fond dominant | Blanc cassé `#fffaf7` | 60 % |
| Texte, structure | Noir `#0b0c10` | 30 % |
| Accent **Lagon** | `#0e6b74` | 10 % — il marque l'action, pas le décor |

Rampe Lagon : 100 `#dbf8fb` · 300 `#80e6f0` · 500 `#0e6b74` · 700 `#0a4c52` · 900 `#052a2e`.
Neutres teintés lagon : 100 `#f7f8f8` · 300 `#d8dada` · 500 `#898f90` · 700 `#575b5c` · 900 `#141515`.
Fonctionnelles : succès `#1c832c` · erreur `#c62a2a` · alerte `#825f1c`.
**Or `#f6e7b4`** : réservé à Prelakay+ et aux Coins. Dégradés autorisés **dans la palette** (linéaires, radiaux,
mesh) ; pas de texte en dégradé, pas de violet, pas de glassmorphism. Texte sur fond clair : lagon-500 ou 700,
jamais 100/300. Mode sombre : retiré.

## Polices (locales, `.woff2`)

- **Fraunces** (SemiBold / Medium) : titres — l'émotion.
- **Onest** (Regular / Medium / SemiBold) : texte, boutons, chiffres — la clarté.
- **Surgena** : wordmark uniquement (licence confirmée).
- Sentence case partout, aucune capitale de mise en forme, pas de mot isolé en couleur ou en italique dans un titre.

## Images

- Photos de scène (Unsplash, Pexels, Pixabay — choisies **en les regardant**) pour les bandeaux d'identité et
  les pages vitrines ; **jamais** sur le catalogue produit. Les vraies photos des stores remplaceront les stand-ins.
- Illustrations **Storyset « Bro »** en lagon pour les écrans vides et les erreurs ; icônes **3dicons « dynamic color »** (CC0, `public/illustrations/3D_Icon_dynamic/`, via `ic3()`) ; icônes d'interface **Tabler Icons** en duotone ;
  formes 3D teintées lagon/or en filigrane. Écartées : tout ce qui montre un « $ ».
- Pages partenaires : pas d'enfant (18 ans minimum pour livrer).

## Ton

**Direct et chaleureux.** Une marketplace à la haïtienne, sans jargon technique.

| À faire | À éviter |
|---|---|
| **Vouvoiement partout** | Tutoiement, ton corporate ou froid |
| Phrases courtes, verbes d'action (« Trouvez », « Retirez », « Payez ») | « Découvrez nos solutions », formules vagues |
| Nommer l'action concrète et son résultat | Jargon : backend, API, escrow (côté acheteur), algorithme |
| Humour léger dans les états vides et les erreurs | Humour qui minimise un vrai problème (argent, litige) |
| Parler d'Haïti et de « la plateforme » | Ramener tout aux Cayes : citer Les Cayes **quand c'est le sujet** (pilote, exploitation), pas par réflexe |
| Le français (v1) | Le créole (v2), sauf le nom lui-même |
| Une information utile, sinon rien | Expliquer ce que tout le monde sait d'une marketplace (« Gardez un coupon, puis saisissez son code ») |

## Vocabulaire établi (ne jamais renommer sans le signaler — règle 4)

| Terme | Sens | Note |
|---|---|---|
| **Store** | une boutique sur Prelakay | mot utilisé dans l'interface (« les stores près de vous ») |
| **Click & Collect / Retrait en magasin** | commander puis retirer au comptoir | « Retrait en magasin » côté acheteur |
| **Code de retrait** | 6 chiffres + QR | |
| **PrelakayPay** | le wallet | ex-« wallet » / « Wallet » |
| **Argent protégé** | escrow, vu par l'acheteur | « escrow » : stores et admin seulement |
| **Coins** | récompenses (100 = 10 HTG) | jamais « points », jamais « $ » |
| **Points de confiance** | terme réservé (badges stores) | |
| **Points de fidélité** | **retirés** (20 nov.) | terme réservé, ne pas réutiliser |
| **Store Health Score (SHS)** | note de comportement du store | pas « StoreLife » |
| **Store de confiance** | badge (SHS ≥ 80, 20 retraits) | |
| **Prelakay+** | abonnement acheteur | badge or |
| **Discovery** | onglet de découverte (mobile) | |
| **Sponsorisé** | mention de toute pub | |

## Mots et promesses interdits

« le premier / le n°1 / le meilleur / le moins cher », « des milliers de… », toute statistique d'usage,
« livraison gratuite » (sans la condition), « paiement à la livraison », « ouvert 24 h/24 », « agréé par la BRH »,
« garanti 100 % », « sans risque » (préférer « votre argent est protégé jusqu'à… »), « partenaire de Shein /
Amazon / AliExpress », « IA » comme argument de vente, « escrow » côté acheteur, « points de fidélité ».
