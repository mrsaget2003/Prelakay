/**
 * TOUT le texte de la landing prelakay.com v3 (français, vouvoiement). Template : itsasidejob.com.
 * Règle : rien d'inventé présenté comme définitif.
 *   - texte non fourni par SAGA     → préfixe "[COPY À VALIDER]"
 *   - chiffre, route, numéro, lien  → "[À CONFIRMER]"
 * Les marqueurs sont retirés à l'affichage (cleanContent) et listés par `npm run a-fournir`.
 * Faits : skill prelakay-overview (marketplace des boutiques de la ville, argent protégé jusqu'à la
 * remise, retrait au comptoir ou livraison, PrelakayPay / MonCash / NatCash).
 * Consigne de SAGA (22 déc.) : ne jamais parler du pilote ni d'une ville précise ; lieu affiché dans le hero : « Sud, Haïti » (aucune ville dans le pied de page).
 * Chaque section pousse le visiteur vers une action : ouvrir l'application, vendre ou livrer.
 */
import { cleanContent } from "./markers";

const raw = {
  meta: {
    title: "Prelakay | Votre marché en ligne",
    description:
      "Prelakay met en ligne les boutiques de votre ville : vous commandez, votre argent reste protégé, et vous retirez au comptoir ou vous vous faites livrer.",
  },

  cursor: { view: "Voir", drag: "← →" },

  /** Barre de navigation (réf. Sidejob : logo, liens séparés par des virgules, bouton). */
  nav: {
    homeLabel: "Prelakay, accueil",
    /** Adresse du logo (la langue est ajoutée toute seule : /fr, /en, /kr). */
    home: "/",
    linksLabel: "Sections",
    /** Demande de SAGA (22 déc.) : Accueil, Blog (page à part), FAQ. */
    links: [
      { label: "Accueil", href: "/" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/#faq" },
    ],
    start: { label: "Commencer", href: "https://app.prelakay.com" },
    login: { label: "Connexion", href: "https://app.prelakay.com" },
    sound: { on: "Son activé", off: "Son coupé", hint: "touche M" },
    menu: { open: "Menu", close: "Fermer", label: "Menu du site" },
  },

  hero: {
    // Accroche de marque (design-prelakay.md §1) : c'est le titre du hero, posé sous les photos.
    // Espace fine insécable avant « ? » : le point d'interrogation ne part jamais seul à la ligne.
    slogan: "Cherchez-vous encore votre produit\u202F?",
    /** Bouton clavier qui écarte les photos (le clic sur une photo fait la même chose). */
    reveal: "[COPY À VALIDER] Écarter les photos",
    revealBack: "[COPY À VALIDER] Ramener les photos",
    // Fait vérifié (prelakay-overview) : commande en ligne, argent protégé jusqu'à la remise, retrait ou livraison.
    intro:
      "[COPY À VALIDER] Les boutiques de votre ville, en ligne : vous commandez, votre argent reste protégé, vous retirez au comptoir ou vous vous faites livrer.",
    location: "Sud, Haïti",
    scroll: "Défiler pour découvrir",
  },

  // ── Sprints suivants : squelettes de contenu (remplis sprint par sprint) ──
  content: {
    intro:
      "Prelakay met en ligne les boutiques de votre ville. Vous trouvez le produit près de chez vous, vous payez avec les moyens de paiement locaux et internationaux, votre argent reste protégé, et vous retirez au comptoir ou vous vous faites livrer.",
    label: { left: "[COPY À VALIDER] ce qu'on fait pour vous", right: "[COPY À VALIDER] à propos" },
    // Faits vérifiés (prelakay-overview : produit, argent et règles) ; rédaction à valider par SAGA.
    blocks: [
      {
        title: "Pas un simple annuaire",
        body: "Vous voyez ce qui est disponible près de chez vous avant de vous déplacer, et chaque boutique est vérifiée avant d'ouvrir sa vitrine.",
      },
      {
        title: "[COPY À VALIDER] Commandez, passez, récupérez",
        body: "[COPY À VALIDER] Vous commandez en ligne, puis vous retirez au comptoir avec un code ou un QR. Vous préférez rester chez vous ? Un livreur partenaire vous apporte la commande.",
      },
      {
        title: "Votre argent reste protégé",
        body: "Vous payez avec le wallet intégré PrelakayPay, les moyens de paiement locaux ou par carte. Depuis l'étranger, vous pouvez aussi payer le panier d'un proche.",
      },
    ],
    cta: { label: "[COPY À VALIDER] Trouver mon produit", href: "https://app.prelakay.com" },
  },
  services: {
    // Les métiers du brouillon du sprint (plomberie, ménage, hébergement…) ne sont pas dans le produit :
    // la liste dit ce que l'on fait avec Prelakay (prelakay-overview, fiche 02). À valider par SAGA.
    label: { left: "[COPY À VALIDER] avec Prelakay, vous pouvez…", right: "[COPY À VALIDER] services" },
    words: [
      { slug: "chercher", label: "[COPY À VALIDER] chercher" },
      { slug: "comparer", label: "[COPY À VALIDER] comparer" },
      { slug: "commander", label: "[COPY À VALIDER] commander" },
      { slug: "payer", label: "[COPY À VALIDER] payer" },
      { slug: "retirer", label: "[COPY À VALIDER] retirer" },
      { slug: "recevoir", label: "[COPY À VALIDER] recevoir" },
      { slug: "offrir", label: "[COPY À VALIDER] offrir" },
    ],
  },
  /** #5 « Comment ça marche », pour les trois publics (demande de SAGA, 22 déc.). Faits : prelakay-overview
   *  (fiches 01 à 03) et les FAQ de l'application (vendeurs, livreurs partenaires). */
  work: {
    label: { left: "[COPY À VALIDER] comment ça marche", right: "[COPY À VALIDER] acheteurs, vendeurs, livreurs" },
    // Quatre lignes courtes, comme la référence.
    statement: ["[COPY À VALIDER] Fait", "en Haïti,", "pour", "votre ville."],
    roles: [
      {
        id: "acheteurs",
        title: "[COPY À VALIDER] Vous achetez",
        steps: [
          "Cherchez votre produit dans les boutiques de votre ville : vous saurez où le prendre.",
          "Payez avec PrelakayPay, les moyens de paiement locaux ou par carte. Votre argent reste protégé.",
          "Retirez au comptoir avec votre code, ou faites-vous livrer. Depuis l'étranger, payez le panier d'un proche.",
        ],
        cta: { label: "[COPY À VALIDER] Commencer mes achats", href: "https://app.prelakay.com" },
      },
      {
        id: "vendeurs",
        title: "[COPY À VALIDER] Vous vendez",
        steps: [
          "Enregistrez votre commerce et passez le KYC.",
          "Mettez vos produits en ligne et suivez vos statistiques.",
          "Préparez la commande : l'argent arrive sur votre PrelakayPay après le retrait ou la livraison.",
        ],
        cta: { label: "[COPY À VALIDER] Enregistrer mon commerce", href: "https://vendeurs.prelakay.com" },
      },
      {
        id: "livreurs",
        title: "[COPY À VALIDER] Vous livrez",
        steps: [
          "Créez votre compte et passez le KYC : 18 ans et plus, à moto, à vélo ou en voiture.",
          "Choisissez vos courses, près de chez vous : chacune affiche ce qu'elle rapporte avant que vous l'acceptiez.",
          "Remettez le colis, saisissez le code du client : vous êtes payé à la course, sans rien avancer.",
        ],
        cta: { label: "[COPY À VALIDER] Devenir livreur partenaire", href: "https://partenaires.prelakay.com" },
      },
    ],
    /** Titre de la grille des logos (data/images/logo-reveal.json), seulement avec l'accord des boutiques. */
    logosLabel: "Retrouvez-les sur notre plateforme",
    /** Lus par les lecteurs d'écran sur la grille des logos. */
    logosA11y: { newTab: "nouvel onglet", shop: "Boutique", writeTo: "écrire à", partner: "" },
  },
  /** #12 Bande « passez à l'action » (réf. Sidejob « want to hear how we can help? »). Titre puis
   *  magasins d'applications (data/app.json) ; Acheter / Vendre / Livrer sont dans le pied de page.
   *  Image de fond et couleurs du texte : data/images/take-action.json. Liens donnés par SAGA (22 déc.). */
  contact: {
    title: ["[COPY À VALIDER] Votre ville", "vous attend", "sur Prelakay."],
    storesLabel: "[COPY À VALIDER] Bientôt dans les magasins d'applications",
    soon: "[COPY À VALIDER] À venir",
    googlePlay: { small: "Disponible sur", name: "Google Play" },
    appStore: { small: "Télécharger dans", name: "l'App Store" },
  },
  /** #10 Journal : carrousel de la home (affiché seulement s'il y a des articles) et pages /blog.
   *  Articles : data/blog/blog.json + data/blog/md/*.mdx (lib/blog.ts) ; aucun article inventé. */
  blog: {
    /** Adresse de la page du blog (préfixée par la langue). */
    base: "/blog",
    title: "[COPY À VALIDER] Le journal Prelakay.",
    intro: "Le blog de Prelakay : là où l'on partage des conseils, l'avancée du projet et des astuces.",
    empty: "[COPY À VALIDER] Les premiers articles arrivent bientôt.",
    back: "Retour à l'accueil",
    latest: "Derniers articles",
    all: "Tous les articles",
    prev: "Article précédent",
    next: "Article suivant",
    read: "Lire l'article",
    draft: "Brouillon",
    backToBlog: "Tous les articles",
    /** Compteur de vues (data/blog/views.json, lib/views.ts). */
    views: { one: "vue", other: "vues" },
    /** Fenêtre de partage d’un article (components/marketing/Blog/ShareDialog.tsx). */
    share: {
      button: "Partager",
      title: "Partager cet article",
      sendWith: "Envoyer avec",
      sms: "SMS",
      link: "Lien de l’article",
      copy: "Copier",
      copied: "Copié",
      close: "Fermer",
      text: "À lire sur Prelakay :",
      newTab: "(nouvel onglet)",
    },
    /** Articles écrits en français : ce bandeau s’affiche sur /en et /kr (vide en français). */
    frenchOnly: "",
  },
  /** #7 Pied de page sombre (réf. Sidejob, Motive ; lettre d'information : zypsy #12). Colonne « Légal » :
   *  data/legal/ (copie des textes de l'application, CLAUDE.md règle 8), pages /legal/<slug>.
   *  Réseaux (« Suivre ») : data/social.json ; lettre d'information : /api/newsletter → Apps Script (docs/NEWSLETTER.md). */
  footer: {
    logoAlt: "Prelakay",
    navLabel: "Pied de page",
    newTab: "(nouvel onglet)",
    /** Sélecteur de langue (lib/i18n.ts). */
    langTitle: "Langue",
    // Accroche de marque (design-prelakay.md §1), reprise en tête du pied de page.
    tagline: "Cherchez-vous encore votre produit\u202F?",
    cta: { label: "[COPY À VALIDER] Ouvrir Prelakay", href: "https://app.prelakay.com" },
    columns: [
      {
        title: "Prelakay",
        links: [
          { label: "Accueil", href: "/" },
          { label: "[COPY À VALIDER] Comment ça marche", href: "/#boutiques" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        title: "[COPY À VALIDER] Commencer",
        links: [
          { label: "[COPY À VALIDER] Acheter", href: "/acheter" },
          { label: "[COPY À VALIDER] Vendre", href: "/vendre" },
          { label: "[COPY À VALIDER] Livrer", href: "/livrer" },
        ],
      },
      {
        // Ressources prévues par docs/PLAN.md et prelakay-overview (fiche 05) : Blog, Documentation, Marque.
        // Un lien sans page (href vide) s'affiche grisé avec « bientôt ».
        title: "[COPY À VALIDER] Ressources",
        links: [
          { label: "Blog", href: "/blog" },
          { label: "Documentation", href: "" },
          { label: "Marque", href: "" },
        ],
      },
    ],
    soon: "bientôt",
    legalTitle: "Légal",
    legalBase: "/legal/",
    /** Pages /legal et /support (docs/PLAN.md §2 bis), en tête de leur colonne. */
    legalAll: { label: "[COPY À VALIDER] Tous les documents", href: "/legal" },
    // Centre d'aide (SAGA, 22 déc. 2026) : l'e-mail de contact et le support WhatsApp de l'application.
    helpTitle: "Centre d’aide",
    helpPage: { label: "[COPY À VALIDER] Toutes les réponses", href: "/support" },
    email: "contactez-nous@prelakay.com",
    support: { label: "Support WhatsApp", url: "https://wa.me/50931341428", image: "/images/social/ws.png" },
    followTitle: "Suivre",
    newsletter: {
      title: "[COPY À VALIDER] Les nouveautés, dans votre boîte mail.",
      text: "[COPY À VALIDER] Nouvelles boutiques, conseils pour bien acheter, ouverture des applications : recevez l'essentiel de Prelakay.",
      label: "Votre e-mail",
      placeholder: "vous@exemple.com",
      submit: "S'inscrire",
      sending: "Envoi…",
      invalid: "Vérifiez votre adresse e-mail.",
      consent: "J’accepte de recevoir les e-mails de Prelakay. Désinscription en un clic, à tout moment.",
      consentMissing: "Cochez la case pour recevoir nos e-mails.",
      captcha: "[COPY À VALIDER] Vérification en cours. Réessayez dans un instant.",
      captchaBox: "[COPY À VALIDER] Cochez la case « Vérifiez que vous êtes humain », puis réessayez.",
      ok: "[COPY À VALIDER] C'est noté : à très vite dans votre boîte mail.",
      error: "[COPY À VALIDER] L'inscription n'a pas fonctionné. Réessayez dans un instant.",
      soon: "[COPY À VALIDER] Les inscriptions ouvrent très bientôt. Revenez nous voir\u202F!",
    },
    /** Année de lancement : le pied de page affiche « © 2026 », puis « © 2026–2027 »… tout seul. */
    since: 2026,
    owner: "Prelakay LLC",
    backToTop: "Haut de page",
  },
  /**
   * Titres et descriptions des pages pour Google (le titre devient le lien bleu du résultat et des
   * liens annexes). Validés par SAGA le 23 déc. 2026 ; le gabarit ajoute « | Prelakay ».
   */
  seo: {
    blog: {
      title: "Blog : bien acheter, bien vendre",
      description: "[COPY À VALIDER] Conseils pour acheter l’esprit tranquille, vendre plus et suivre toutes les nouveautés des boutiques Prelakay.",
    },
  },
  /** Pages de lecture (légal, articles) : components/docs/. */
  /** Pages pour les liens de Google (docs/PLAN.md §2 bis, demande de SAGA du 24 déc. 2026) : /acheter,
   *  /vendre, /livrer, /support, /legal. Hors de la barre, reliées par le pied de page ; le texte reprend les étapes
   *  de « Comment ça marche » et la FAQ (lib/pages.ts). */
  pages: {
    labels: { how: "Comment ça marche", faq: "Questions fréquentes", contact: "Nous écrire", email: "Par e-mail", docs: "Documents", read: "À lire aussi" },
    acheter: { title: "Acheter", description: "[COPY À VALIDER] Trouvez votre produit dans les boutiques de votre ville, payez avec les moyens de paiement locaux ou par carte, puis retirez au comptoir ou faites-vous livrer." },
    vendre: { title: "Vendre", description: "[COPY À VALIDER] Mettez votre commerce en ligne sur Prelakay : enregistrez-vous, publiez vos produits et recevez l'argent sur votre PrelakayPay après le retrait ou la livraison." },
    livrer: { title: "Livrer", description: "[COPY À VALIDER] Devenez livreur partenaire de Prelakay : 18 ans et plus, à moto, à vélo ou en voiture, payé à la course." },
    support: { title: "Support", description: "[COPY À VALIDER] Les réponses aux questions sur Prelakay, et comment nous écrire par e-mail ou sur WhatsApp." },
    legal: { title: "Légal", description: "[COPY À VALIDER] Les documents légaux de Prelakay : conditions d'utilisation, conditions des vendeurs, retours, confidentialité, moyens de paiement et mentions légales." },
  },
  doc: { toc: "Sommaire", anchor: "Copier le lien de cette section", copied: "Lien copié", minutes: "min de lecture" },
  legal: {
    updated: "Mis à jour le",
    back: "Accueil",
    /** Textes juridiques en français seulement (une seule source validée, CLAUDE.md règle 8) : bandeau sur /en et /kr. */
    frenchOnly: "",
    source: "[COPY À VALIDER] Ce texte est aussi disponible dans l'application Prelakay. Une question ? Écrivez-nous à contactez-nous@prelakay.com.",
  },
  /** #9 Page 404 (réf. iyO, remasterisée en radar de recherche). */
  notFound: {
    title: "Page introuvable (erreur 404)",
    before: "[COPY À VALIDER] Cette page n'existe pas (encore). Comme un produit qu'on cherche partout… sauf qu'ici, on peut vous aider. Retournez à l'",
    home: "accueil",
    after: " ou cherchez directement :",
    label: "Cherchez votre produit",
    placeholder: "Un téléphone, du riz, des chaussures…",
    submit: "Chercher",
    /** Recherche de l'application (le préfixe /fr est ajouté par l'application). */
    searchUrl: "[À CONFIRMER] https://app.prelakay.com/search?q=",
    logoAlt: "Prelakay",
  },
};

/** Texte source en français : modèle des traductions (landing.en.ts, landing.kr.ts). */
export const fr = raw;
export type LandingRaw = typeof raw;

export const landing = cleanContent(raw);
export type LandingContent = typeof landing;
