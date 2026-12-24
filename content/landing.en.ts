/**
 * Landing en anglais (www.prelakay.com/en), traduction de content/landing.fr.ts (23 déc. 2026).
 * TRADUCTION À VALIDER PAR SAGA : même structure que le français (TypeScript refuse une clé manquante),
 * mêmes marqueurs que le texte source. Les adresses restent celles du français : la langue est ajoutée
 * toute seule (content/index.ts). Faits : les mêmes que la version française, rien d'ajouté.
 */
import type { LandingRaw } from "./landing.fr";

export const en: LandingRaw = {
  meta: {
    title: "Prelakay | Your online marketplace",
    description:
      "Prelakay puts the shops of your city online: you order, your money stays protected, and you pick up at the counter or get it delivered.",
  },

  cursor: { view: "View", drag: "← →" },

  nav: {
    homeLabel: "Prelakay, home",
    home: "/",
    linksLabel: "Sections",
    links: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/#faq" },
    ],
    start: { label: "Get started", href: "https://app.prelakay.com" },
    login: { label: "Log in", href: "https://app.prelakay.com" },
    sound: { on: "Sound on", off: "Sound off", hint: "M key" },
    menu: { open: "Menu", close: "Close", label: "Site menu" },
  },

  hero: {
    slogan: "Still looking for your product?",
    reveal: "[COPY À VALIDER] Spread the photos",
    revealBack: "[COPY À VALIDER] Bring the photos back",
    intro:
      "[COPY À VALIDER] The shops of your city, online: you order, your money stays protected, you pick up at the counter or get it delivered.",
    location: "South, Haiti",
    scroll: "Scroll to discover",
  },

  content: {
    intro:
      "Prelakay puts the shops of your city online. You find the product near you, you pay with local and international payment methods, your money stays protected, and you pick up at the counter or get it delivered.",
    label: { left: "[COPY À VALIDER] what we do for you", right: "[COPY À VALIDER] about" },
    blocks: [
      {
        title: "More than a directory",
        body: "You see what is available near you before you head out, and every shop is verified before it opens its storefront.",
      },
      {
        title: "[COPY À VALIDER] Order, stop by, pick up",
        body: "[COPY À VALIDER] You order online, then pick up at the counter with a code or a QR. Rather stay home? A delivery partner brings you the order.",
      },
      {
        title: "Your money stays protected",
        body: "You pay with PrelakayPay, the built-in wallet, with local payment methods or by card. From abroad, you can also pay for a loved one's cart.",
      },
    ],
    cta: { label: "[COPY À VALIDER] Find my product", href: "https://app.prelakay.com" },
  },
  services: {
    label: { left: "[COPY À VALIDER] with Prelakay, you can…", right: "[COPY À VALIDER] services" },
    words: [
      { slug: "chercher", label: "[COPY À VALIDER] search" },
      { slug: "comparer", label: "[COPY À VALIDER] compare" },
      { slug: "commander", label: "[COPY À VALIDER] order" },
      { slug: "payer", label: "[COPY À VALIDER] pay" },
      { slug: "retirer", label: "[COPY À VALIDER] pick up" },
      { slug: "recevoir", label: "[COPY À VALIDER] receive" },
      { slug: "offrir", label: "[COPY À VALIDER] gift" },
    ],
  },
  work: {
    label: { left: "[COPY À VALIDER] how it works", right: "[COPY À VALIDER] buyers, sellers, couriers" },
    statement: ["[COPY À VALIDER] Made", "in Haiti,", "for", "your city."],
    roles: [
      {
        id: "acheteurs",
        title: "[COPY À VALIDER] You buy",
        steps: [
          "Look for your product in the shops of your city: you will know where to get it.",
          "Pay with PrelakayPay, local payment methods or by card. Your money stays protected.",
          "Pick up at the counter with your code, or get it delivered. From abroad, pay for a loved one's cart.",
        ],
        cta: { label: "[COPY À VALIDER] Start shopping", href: "https://app.prelakay.com" },
      },
      {
        id: "vendeurs",
        title: "[COPY À VALIDER] You sell",
        steps: [
          "Register your business and complete the identity check (KYC).",
          "Put your products online and follow your statistics.",
          "Prepare the order: the money reaches your PrelakayPay after pickup or delivery.",
        ],
        cta: { label: "[COPY À VALIDER] Register my business", href: "https://vendeurs.prelakay.com" },
      },
      {
        id: "livreurs",
        title: "[COPY À VALIDER] You deliver",
        steps: [
          "Create your account and complete the identity check (KYC): 18 and over, by motorbike, bicycle or car.",
          "Choose your runs, close to home: each one shows what it pays before you accept it.",
          "Hand over the parcel, enter the customer's code: you are paid per run, without advancing anything.",
        ],
        cta: { label: "[COPY À VALIDER] Become a delivery partner", href: "https://partenaires.prelakay.com" },
      },
    ],
    logosLabel: "Find them on our platform",
    logosA11y: { newTab: "new tab", shop: "Shop", writeTo: "write to", partner: "Become a partner" },
  },
  contact: {
    title: ["[COPY À VALIDER] Your city", "is waiting for you", "on Prelakay."],
    storesLabel: "[COPY À VALIDER] Soon in the app stores",
    soon: "[COPY À VALIDER] Coming soon",
    googlePlay: { small: "Get it on", name: "Google Play" },
    appStore: { small: "Download on the", name: "App Store" },
  },
  blog: {
    base: "/blog",
    title: "[COPY À VALIDER] The Prelakay journal.",
    intro: "The Prelakay blog: where we share tips, project updates and advice.",
    empty: "[COPY À VALIDER] The first articles are coming soon.",
    back: "Back to home",
    latest: "Latest articles",
    all: "All articles",
    prev: "Previous article",
    next: "Next article",
    read: "Read the article",
    draft: "Draft",
    backToBlog: "All articles",
    views: { one: "view", other: "views" },
    share: {
      button: "Share",
      title: "Share this article",
      sendWith: "Send with",
      sms: "SMS",
      link: "Article link",
      copy: "Copy",
      copied: "Copied",
      close: "Close",
      text: "A good read on Prelakay:",
      newTab: "(new tab)",
    },
    frenchOnly: "This article is written in French.",
  },
  footer: {
    logoAlt: "Prelakay",
    navLabel: "Footer",
    newTab: "(new tab)",
    langTitle: "Language",
    tagline: "Still looking for your product?",
    cta: { label: "[COPY À VALIDER] Open Prelakay", href: "https://app.prelakay.com" },
    columns: [
      {
        title: "Prelakay",
        links: [
          { label: "Home", href: "/" },
          { label: "[COPY À VALIDER] How it works", href: "/#boutiques" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        title: "[COPY À VALIDER] Get started",
        links: [
          { label: "[COPY À VALIDER] Buy", href: "/acheter" },
          { label: "[COPY À VALIDER] Sell", href: "/vendre" },
          { label: "[COPY À VALIDER] Deliver", href: "/livrer" },
        ],
      },
      {
        title: "[COPY À VALIDER] Resources",
        links: [
          { label: "Blog", href: "/blog" },
          { label: "Documentation", href: "" },
          { label: "Brand", href: "" },
        ],
      },
    ],
    soon: "soon",
    legalTitle: "Legal",
    legalBase: "/legal/",
    /** Pages /legal et /support (docs/PLAN.md §2 bis), en tête de leur colonne. */
    legalAll: { label: "[COPY À VALIDER] All documents", href: "/legal" },
    helpTitle: "Help center",
    helpPage: { label: "[COPY À VALIDER] All answers", href: "/support" },
    email: "contactez-nous@prelakay.com",
    support: { label: "WhatsApp support", url: "https://wa.me/50931341428", image: "/images/social/ws.png" },
    followTitle: "Follow",
    newsletter: {
      title: "[COPY À VALIDER] The news, in your inbox.",
      text: "[COPY À VALIDER] New shops, tips to buy well, app launches: get the essentials from Prelakay.",
      label: "Your email",
      placeholder: "you@example.com",
      submit: "Subscribe",
      sending: "Sending…",
      invalid: "Check your email address.",
      consent: "[COPY À VALIDER] I agree to receive emails from Prelakay. Unsubscribe in one click, at any time.",
      consentMissing: "Tick the box to receive our emails.",
      captcha: "[COPY À VALIDER] Verification in progress. Try again in a moment.",
      captchaBox: "[COPY À VALIDER] Tick the “Verify you are human” box, then try again.",
      ok: "[COPY À VALIDER] Got it: see you soon in your inbox.",
      error: "[COPY À VALIDER] Sign-up didn't work. Try again in a moment.",
      soon: "[COPY À VALIDER] Sign-ups open very soon. Come back and see us!",
    },
    since: 2026,
    owner: "Prelakay LLC",
    backToTop: "Back to top",
  },
  seo: {
    blog: {
      title: "[COPY À VALIDER] Blog: buy well, sell well",
      description: "[COPY À VALIDER] Tips to shop with peace of mind, sell more and follow all the news from Prelakay shops.",
    },
  },
  pages: {
    labels: { how: "How it works", faq: "Frequently asked questions", contact: "Write to us", email: "By email", docs: "Documents", read: "Read also" },
    acheter: { title: "Buy", description: "[COPY À VALIDER] Find your product in the shops of your city, pay with local payment methods or by card, then pick up at the counter or get it delivered." },
    vendre: { title: "Sell", description: "[COPY À VALIDER] Put your business online on Prelakay: register, publish your products and receive the money on your PrelakayPay after pickup or delivery." },
    livrer: { title: "Deliver", description: "[COPY À VALIDER] Become a Prelakay delivery partner: 18 and over, by motorbike, bicycle or car, paid per run." },
    support: { title: "Support", description: "[COPY À VALIDER] Answers to questions about Prelakay, and how to write to us by email or on WhatsApp." },
    legal: { title: "Legal", description: "[COPY À VALIDER] Prelakay's legal documents: terms of use, seller terms, returns, privacy, payment methods and legal notice." },
  },
  doc: { toc: "Contents", anchor: "Copy the link to this section", copied: "Link copied", minutes: "min read" },
  legal: {
    updated: "Updated on",
    back: "Home",
    frenchOnly: "Our legal texts exist in French only: this French version is the one that applies.",
    source: "[COPY À VALIDER] This text is also available in the Prelakay app. A question? Write to us at contactez-nous@prelakay.com.",
  },
  notFound: {
    title: "Page not found (404 error)",
    before: "[COPY À VALIDER] This page doesn't exist (yet). Like a product you search for everywhere… except here, we can help. Go back to the ",
    home: "home page",
    after: " or search directly:",
    label: "Search for your product",
    placeholder: "A phone, rice, shoes…",
    submit: "Search",
    searchUrl: "[À CONFIRMER] https://app.prelakay.com/search?q=",
    logoAlt: "Prelakay",
  },
};
