/**
 * Landing en anglais (www.prelakay.com/en), traduction de content/landing.fr.ts (23 déc. 2026).
 * Modèle : landing.fr.ts (validé par SAGA). Même structure ; un texte traduit fidèlement du français
 * validé est validé (SAGA, 24 déc. 2026). Si le français change, la traduction suit.
 * Les adresses restent celles du français : la langue est ajoutée
 * toute seule (content/index.ts). Faits : les mêmes que la version française, rien d'ajouté.
 */
import type { LandingRaw } from "./landing.fr";

export const en: LandingRaw = {
  meta: {
    title: "Prelakay | Your online market",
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
    reveal: "Spread the photos",
    revealBack: "Bring the photos back",
    intro:
      "The shops of your city, online: you order, your money stays protected, you pick up at the counter or get it delivered.",
    location: "South, Haiti",
    scroll: "Scroll to discover",
  },

  content: {
    intro:
      "Prelakay puts the shops of your city online. You find the product near you, you pay with local and international payment methods, your money stays protected, and you pick up at the counter or get it delivered.",
    label: { left: "what we do for you", right: "about" },
    blocks: [
      {
        title: "More than a directory",
        body: "You see what is available near you before you head out, and every shop is verified before it opens its storefront.",
      },
      {
        title: "Order, stop by, pick up",
        body: "You order online, then pick up at the counter with a code or a QR. Rather stay home? A delivery partner brings you the order.",
      },
      {
        title: "Your money stays protected",
        body: "You pay with PrelakayPay, the built-in wallet, with local payment methods or by card. From abroad, you can also pay for a loved one's cart.",
      },
    ],
    cta: { label: "Find my product", href: "https://app.prelakay.com" },
  },
  services: {
    label: { left: "with Prelakay, you can…", right: "services" },
    words: [
      { slug: "chercher", label: "search" },
      { slug: "comparer", label: "compare" },
      { slug: "commander", label: "order" },
      { slug: "payer", label: "pay" },
      { slug: "retirer", label: "pick up" },
      { slug: "recevoir", label: "receive" },
      { slug: "offrir", label: "gift" },
    ],
  },
  work: {
    label: { left: "how it works", right: "buyers, sellers, couriers" },
    statement: ["Made", "in Haiti,", "for", "your city."],
    roles: [
      {
        id: "acheteurs",
        title: "You buy",
        steps: [
          "Look for your product in the shops of your city: you will know where to get it.",
          "Pay with PrelakayPay, local payment methods or by card. Your money stays protected.",
          "Pick up at the counter with your code, or get it delivered. From abroad, pay for a loved one's cart.",
        ],
        cta: { label: "Start shopping", href: "https://app.prelakay.com" },
      },
      {
        id: "vendeurs",
        title: "You sell",
        steps: [
          "Register your business and complete the identity check (KYC).",
          "Put your products online and follow your statistics.",
          "Prepare the order: the money reaches your PrelakayPay after pickup or delivery.",
        ],
        cta: { label: "Register my business", href: "https://vendeurs.prelakay.com" },
      },
      {
        id: "livreurs",
        title: "You deliver",
        steps: [
          "Create your account and complete the identity check (KYC): 18 and over, by motorbike, bicycle or car.",
          "Choose your runs, close to home: each one shows what it pays before you accept it.",
          "Hand over the parcel, enter the customer's code: you are paid per run, without advancing anything.",
        ],
        cta: { label: "Become a delivery partner", href: "https://partenaires.prelakay.com" },
      },
    ],
    logosLabel: "Find them on our platform",
    logosA11y: { newTab: "new tab", shop: "Shop", writeTo: "write to", partner: "" },
  },
  contact: {
    title: ["Your city", "is waiting for you", "on Prelakay."],
    storesLabel: "Soon in the app stores",
    soon: "Coming soon",
    googlePlay: { small: "Get it on", name: "Google Play" },
    appStore: { small: "Download on the", name: "App Store" },
  },
  blog: {
    base: "/blog",
    title: "The Prelakay journal.",
    intro: "The Prelakay blog: where we share tips, project updates and advice.",
    empty: "The first articles are coming soon.",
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
    index: {
      all: "All",
      filter: "Filter by tag",
      subscribe: "Get the news",
      search: "Search articles",
      clear: "Clear search",
      sort: "Sort by date",
      newest: "Newest",
      oldest: "Oldest",
      pinned: "Pinned",
      none: "No article matches.",
      reset: "See all articles",
      suggestions: "Suggestions",
      kinds: { article: "Article", section: "Section", tag: "Tag" },
      close: "No exact match. Here are the closest articles.",
      featured: "Featured articles",
      count: { one: "article", other: "articles" },
    },
    frenchOnly: "This article is written in French.",
  },
  footer: {
    logoAlt: "Prelakay",
    navLabel: "Footer",
    newTab: "(new tab)",
    langTitle: "Language",
    tagline: "Still looking for your product?",
    cta: { label: "Open Prelakay", href: "https://app.prelakay.com" },
    columns: [
      {
        title: "Prelakay",
        links: [
          { label: "Home", href: "/" },
          { label: "How it works", href: "/#boutiques" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        title: "Get started",
        links: [
          { label: "Buy", href: "/acheter" },
          { label: "Sell", href: "/vendre" },
          { label: "Deliver", href: "/livrer" },
        ],
      },
      {
        title: "Resources",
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
    helpTitle: "Help center",
    email: "contactez-nous@prelakay.com",
    support: { label: "WhatsApp support", url: "https://wa.me/50931341428", image: "/images/social/ws.png" },
    followTitle: "Follow",
    newsletter: {
      title: "The news, in your inbox.",
      text: "New shops, tips to buy well, app launches: get the essentials from Prelakay.",
      label: "Your email",
      placeholder: "you@example.com",
      submit: "Subscribe",
      sending: "Sending…",
      invalid: "Check your email address.",
      consent: "I agree to receive emails from Prelakay. Unsubscribe in one click, at any time.",
      consentMissing: "Tick the box to receive our emails.",
      captcha: "Verification in progress. Try again in a moment.",
      captchaBox: "Tick the “Verify you are human” box, then try again.",
      ok: "Got it: see you soon in your inbox.",
      error: "Sign-up didn't work. Try again in a moment.",
      soon: "Sign-ups open very soon. Come back and see us!",
    },
    since: 2026,
    owner: "Prelakay LLC",
    backToTop: "Back to top",
  },
  seo: {
    blog: {
      title: "Blog: buy well, sell well",
      description: "Tips to shop with peace of mind, sell more and follow all the news from Prelakay shops.",
    },
  },
  doc: { toc: "Contents", anchor: "Copy the link to this section", copied: "Link copied", minutes: "min read" },
  legal: {
    updated: "Updated on",
    back: "Home",
    frenchOnly: "Our legal texts exist in French only: this French version is the one that applies.",
    source: "This text is also available in the Prelakay app. A question? Write to us at contactez-nous@prelakay.com.",
  },
  notFound: {
    title: "Page not found (404 error)",
    before: "This page doesn't exist (yet). Like a product you search for everywhere… except here, we can help. Go back to the ",
    home: "home page",
    after: " or search directly:",
    label: "Search for your product",
    placeholder: "A phone, rice, shoes…",
    submit: "Search",
    searchUrl: "https://app.prelakay.com/search?q=",
    logoAlt: "Prelakay",
  },
};
