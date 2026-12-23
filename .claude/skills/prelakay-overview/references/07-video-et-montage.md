# 07 — Vidéo et montage : les skills à installer (Marc, 20 déc. 2026)

Pour les films de lancement, les pubs Instagram / TikTok / Facebook, les démos de l'app et les sous-titres.
**Aucun n'est installé dans ce dépôt** : ce sont des dépôts tiers, à lire avant de les installer (règle de `docs/update/PLUGIN.md`), et ils s'installent **dans le dossier global des skills** (`~/.claude/skills/`), pas dans le projet. Sources vérifiées le 20 déc. 2026 ; relire le README de chacun avant d'installer, les commandes peuvent changer.

| Skill | À quoi il sert chez nous | Installer | Il faut |
|---|---|---|---|
| **cinetic** (Leonxlnx/cinetic) | films de lancement et pubs en Remotion : réalisation, animation, musique | `npx skills add Leonxlnx/cinetic --skill cinetic -g -a claude-code -y` — ou plugin : `/plugin marketplace add Leonxlnx/cinetic` puis `/plugin install cinetic@cinetic` | Node 22+, ffmpeg 6+ (Windows : `winget install OpenJS.NodeJS.LTS Gyan.FFmpeg`) |
| **motionmaxxing** (Tejashmakwana/motionmaxxing, Apache-2.0) | promo d'une marque à partir du site (`www.prelakay.com`) : storyboard, film en GSAP, il note son propre rendu | `git clone https://github.com/Tejashmakwana/motionmaxxing ~/.claude/skills/motionmaxxing` puis `bash ~/.claude/skills/motionmaxxing/install.sh` (vérifie seulement, n'installe rien sur le système) | Node 22+, Python 3, ffmpeg, Chrome ; voix et musique : clé ElevenLabs (facultative) |
| **reanimate** (NiazMorshed2007/reanimate, MIT) | refaire une animation de référence (un site, une vidéo, un GIF) et vérifier image par image que la copie bouge pareil | `npx skills add NiazMorshed2007/reanimate -g` | Node, Playwright |
| **whisperx** (ThePlasmak/whisperx) | transcription mot à mot avec l'horodatage et les voix : sous-titres des vidéos (français ; le créole est à tester) | `npx skills add ThePlasmak/whisperx -g` (commande à confirmer sur le README) | Python 3, `pip install whisperx`, ffmpeg |
| **librosa-audio** (xjtulyc/awesome-rosetta-skills) | analyse de la musique : tempo, temps forts — pour caler les coupes sur le rythme | `npx skills add xjtulyc/awesome-rosetta-skills --skill librosa-audio -g` (commande à confirmer sur le README) | Python 3, `pip install librosa` |

## Ordre conseillé

1. **cinetic** (ou **motionmaxxing**, l'alternative en GSAP) pour le film ;
2. **whisperx** pour les sous-titres, **librosa-audio** pour caler sur la musique ;
3. **reanimate** seulement pour refaire une animation précise.

## Règles pour les vidéos de Prelakay

- Les faits de `01` à `06` s'appliquent : aucun chiffre inventé, aucun faux témoignage, aucune fonctionnalité hors version présentée comme disponible.
- La vraie app à l'écran (captures du PWA) ; les maquettes de `public/images/image-from-mockup/` pour un plan d'ensemble.
- Charte : Fraunces et Onest, lagon, « Prelakay » sans accent ; la musique et les voix générées sont dites comme telles si on le demande.
- Un rendu lourd sur une machine modeste : rendre en aperçu à demi-taille, une seule vidéo à la fois (cinetic : `CINETIC_GL=swangle` si le pilote graphique plante).
