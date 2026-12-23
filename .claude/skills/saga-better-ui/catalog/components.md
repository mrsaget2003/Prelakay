# Catalogue de composants (SAGA, 20 déc. 2026)

Des candidats, pas un menu à tout poser : **un seul moment fort par écran**. Avant d'en construire un, proposer 2 à 4 options à l'utilisateur (voir `SKILL.md` § 7). Chaque motif se construit dans la pile du projet (CSS, Web Animations, `motion`, GSAP) ; toujours `transform` et `opacity`, un repli sous `prefers-reduced-motion`, et une version plus légère sur mobile.

## Navigations

| Motif | Ce qu'il fait | Mobile |
|---|---|---|
| Morphing | le bouton se déforme en menu, l'image d'aperçu entre ; un lien choisi déforme encore avec une autre image | une colonne, image réduite |
| Top morphing | reste en haut, grandit en menu avec un petit rebond | idem, sans pousser la page |
| Layered drawer | le menu descend en plusieurs couches de couleur, l'une après l'autre | deux couches |
| Right side drawer | le menu vient de droite et pousse le site, comme s'il était dessous | tiroir seul |
| Bottom morphing | barre en bas qui grandit en menu | le plus adapté au pouce |
| Serif side drawer | un tiroir sort du bouton, liens en serif | idem |
| Diagonal full screen | la page et le menu glissent en diagonale | à désactiver |
| Minimal top morph | une petite pilule s'étire en menu | idem |
| Page drop | la page descend, les autres pages apparaissent au-dessus | à éviter |
| Push-down drawer | toute la page descend et révèle les liens dessous | translation réduite |

## Boutons d'action « qui ne font pas IA »

Fast forward · Liquid arrow · Bouncy · Pixel dissolve · Arrow reveal · Slide swap · Arrow shift · Rollover (le libellé roule vers le haut) · Liquid glass · Viewfinder (coins de visée au survol) · Dock (grossissement façon dock).
Un seul bouton animé par écran (le principal) ; au survol (souris) et à l'appui, jamais en boucle.

## États d'un bouton

| État | Quand | Recette |
|---|---|---|
| **Spinner puis coche** | une action qui prend du temps (payer, envoyer) | le libellé laisse la place à un chargeur, puis à une coche qui se trace (`stroke-dashoffset`), retour au libellé après 1,5 s ; largeur figée pendant tout l'état |
| **Maintenir pour remplir** | une action destructive ou irréversible | un calque se remplit en 1,5 à 2 s linéaire (`clip-path: inset(0 100% 0 0)` → `inset(0)`) ; relâcher le vide en 200 ms ; accessible au clavier (maintenir Espace) |
| **Secousse sur erreur** | un envoi refusé | 3 oscillations de 4 à 6 px en 300 ms sur le champ ou le bouton (jamais la page), avec le message d'erreur écrit |
| **Grandit vers l'écran suivant** | le bouton ouvre une vue | le bouton s'étire jusqu'à devenir le panneau suivant (élément partagé, `view-transition-name`) |

## Heros premium

| Motif | Idée | Prudence |
|---|---|---|
| Dot matrix reveal | une grille de points lumineux se resserre en vraie image du produit | canvas léger ; image fixe sur mobile |
| Liquid distortion | le curseur étire la photo comme un liquide, qui revient en place | shader chargé à la demande, désactivé au toucher |
| Particles morph | une sculpture de particules éclate et se reforme au défilement | bureau seulement, jamais au premier écran mobile |
| Rift transitions | la section se fend en bandes de pixels vers la suivante | une seule par page |
| Floral scramble | des objets devant et derrière le titre s'écartent du curseur | choisir des objets du produit, pas des fleurs par défaut |

## Vingt effets de mouvement (landing)

Zoom through · Pop-in · Liquid transition · Count-up · Particles · Mask transition · Kinetic typography · Shape morph · Parallax · Glitch · Burst · Shape transition · Typewriter · Motion trail · Flip · Liquid motion · Line draw · Overshoot · Light sweep · Impact shake.
Pour chacun, noter avant de coder : l'élément visé, le déclencheur, la durée, la courbe, l'état en mouvement réduit, la version mobile. Count-up seulement sur un vrai chiffre ; glitch rarement (il casse la confiance) ; parallax et motion trail désactivés au toucher.

## Bibliothèques et ressources (à lire, puis à traduire)

| Ressource | Usage | Règle |
|---|---|---|
| **Lenis** | défilement doux d'une landing | désactivé sous mouvement réduit ; jamais dans une app de travail |
| **GSAP** (+ ScrollTrigger) | séquences et défilement scénarisé | skills `gsap-*` |
| **React Bits** | composants animés copiables (texte, fonds, cartes) | prendre la variante CSS, pas Tailwind, si le projet n'en a pas |
| **VengeanceUI**, **skiper-ui**, **orbkit** | composants shadcn (boutons, nombres, bento, prix, navigations, effet « réflexion » d'une IA) | lire le code, garder l'idée, réécrire sans shadcn si le projet ne l'utilise pas |
| **animata.design** | petites animations d'interface | idem |
| **audiocn** | composants audio (sons d'interface) | à vérifier avant usage ; voir `less-ai/sound.md` |

Galeries pour s'inspirer (composition, jamais copie) : superhero.io (heros) · pricingpages.design (prix) · navbar.gallery (navigations) · cta.gallery (appels à l'action) · footer.design (pieds de page).

Outils évoqués par SAGA, **non évalués** (à lire avant toute installation) : Cinetic, reanimate, Motionmaxxing (mouvement) ; librosa (analyse audio, Python) ; WhisperX (transcription).
