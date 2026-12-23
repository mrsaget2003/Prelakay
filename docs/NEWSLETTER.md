# Lettre d'information du pied de page

Même processus que la liste du lancement (compte à rebours, déc. 2026 ; ancienne version archivée dans `_archive/landing-v2-2026-12-21/`), demandé par SAGA le 22 déc. 2026. Seul le message de bienvenue change : le produit est ouvert.

## Le chemin d'une inscription

1. Le formulaire du pied de page (`components/marketing/Footer/Newsletter.tsx`) demande l'adresse e-mail et une case d'accord **décochée par défaut**. Un champ piège invisible écarte les robots.
2. Il envoie `{ email, consent, website }` à la route du site `/api/newsletter` (`app/api/newsletter/route.ts`), sur la même origine.
3. La route vérifie l'origine, l'adresse et l'accord, puis transmet à Google Apps Script avec le secret, côté serveur.
4. Apps Script (`apps-script/Code.gs`) écrit la ligne dans l'onglet `Abonnés` de la feuille Google (sans doublon, Gmail compris : les points et les `+alias` comptent pour une seule adresse ; les adresses jetables sont refusées), puis envoie aussitôt l'e-mail de bienvenue. Si le quota d'envoi est atteint, la ligne reste `en_attente` et le déclencheur réessaie toutes les 10 minutes.
5. Chaque e-mail porte un lien de désinscription en un clic (`doGet`), qui coche `desinscrit` dans la feuille.

Tant que le serveur n'a pas `APPS_SCRIPT_URL` et `APPS_SCRIPT_SECRET`, la route répond « les inscriptions ouvrent très bientôt » et rien n'est gardé.

## Mise en service

Si le script de la liste du lancement est déjà déployé, il suffit de remplacer son code par `apps-script/Code.gs`, puis de publier une **nouvelle version** du déploiement (étape 4). La feuille, l'onglet `Abonnés`, les propriétés et l'URL `/exec` restent les mêmes.

Sinon :

1. Créez une feuille Google. Son identifiant est dans l'URL, entre `/d/` et `/edit`.
2. Sur [script.google.com](https://script.google.com/), créez un projet et collez `apps-script/Code.gs` dans `Code.gs`.
3. Dans **Paramètres du projet › Propriétés du script**, ajoutez :
   - `SHEET_ID` : l'identifiant de la feuille (l'URL complète marche aussi) ;
   - `WAITLIST_SECRET` : une valeur aléatoire longue ;
   - `SENDER_EMAIL` (facultatif) : l'adresse de réponse, par exemple `contactez-nous@prelakay.com`.
4. Exécutez `testerConfiguration()` et autorisez les accès, puis `configurerAccesFeuille()` et `creerTriggers()` une fois chacun.
5. **Déployer › Nouveau déploiement › Application Web** : exécuter en tant que « Moi », accès « Tout le monde ». Copiez l'URL qui finit par `/exec`.
6. Sur le serveur de production du site, définissez `APPS_SCRIPT_URL` (l'URL `/exec`) et `APPS_SCRIPT_SECRET` (la même valeur que `WAITLIST_SECRET`), puis redéployez. Jamais dans une variable `NEXT_PUBLIC_*`. En local : un fichier `.env.local` (ignoré par git), sur le modèle de `.env.example`.

## À savoir

- La route `/api/newsletter` a besoin d'un serveur Node (Vercel, Netlify, un VPS). Un export statique (`output: "export"`) la retirerait : le formulaire répondrait alors en erreur.
- `MailApp` envoie depuis le compte Google qui exécute le script, environ 100 e-mails par jour avec un compte Gmail gratuit. Au-delà, il faudra Google Workspace ou un service d'envoi (à valider par SAGA, règle 5).
- Le texte du message de bienvenue (`genererEmailBienvenue` dans `apps-script/Code.gs`) est `[COPY À VALIDER]`. Il ne nomme aucune ville.
- Limitez l'accès à la feuille aux personnes qui gèrent la liste (`configurerAccesFeuille`).

## Cloudflare Turnstile (anti-robot, 23 déc. 2026)

Le formulaire est protégé par Cloudflare Turnstile, en plus de la case d'accord et du champ piège.
Le widget est invisible pour la plupart des visiteurs : une case n'apparaît que si Cloudflare doute.

1. Cloudflare › Turnstile : ouvrez le widget de l'application ou créez-en un, et ajoutez les noms d'hôte
   `www.prelakay.com`, `prelakay.com` et `localhost`.
2. Côté serveur (Netlify › Site configuration › Environment variables, et `.env` en local) :
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` : la clé du site (publique) ;
   - `TURNSTILE_SECRET_KEY` : la clé secrète (jamais avec le préfixe `NEXT_PUBLIC_`).
3. Relancez `npm run dev` (ou redéployez).

Sans ces clés, le formulaire marche sans vérification. Avec la clé secrète seule, toute inscription est
refusée (le navigateur n'envoie pas de jeton) : posez toujours les deux. Pour tester en local, Cloudflare
publie des clés d'essai (site `1x00000000000000000000AA`, secret `1x0000000000000000000000000000000AA`).
