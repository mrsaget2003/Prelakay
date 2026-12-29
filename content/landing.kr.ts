/**
 * Landing en créole haïtien (www.prelakay.com/kr, code de langue « ht »), traduction de
 * content/landing.fr.ts (23 déc. 2026).
 * Modèle : landing.fr.ts (validé par SAGA). Même structure ; un texte traduit fidèlement du français
 * validé est validé (SAGA, 24 déc. 2026). Si le français change, la traduction suit.
 * Les adresses restent celles du français : la langue
 * est ajoutée toute seule (content/index.ts). Faits : les mêmes que la version française.
 */
import type { LandingRaw } from "./landing.fr";

export const kr: LandingRaw = {
  meta: {
    title: "Prelakay | Votre marché en ligne",
    description:
      "Prelakay mete boutik vil ou yo sou entènèt: ou kòmande, lajan ou rete pwoteje, epi ou al pran li nan kontwa a oswa yo livre l ba ou.",
  },

  cursor: { view: "Gade", drag: "← →" },

  nav: {
    homeLabel: "Prelakay, akèy",
    home: "/",
    linksLabel: "Seksyon",
    links: [
      { label: "Akèy", href: "/" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/#faq" },
    ],
    start: { label: "Kòmanse", href: "https://app.prelakay.com" },
    login: { label: "Konekte", href: "https://app.prelakay.com" },
    sound: { on: "Son an limen", off: "Son an fèmen", hint: "touch M" },
    menu: { open: "Meni", close: "Fèmen", label: "Meni sit la" },
  },

  hero: {
    slogan: "Ou toujou ap chèche pwodui ou?",
    reveal: "Ouvri foto yo",
    revealBack: "Remete foto yo",
    intro:
      "Boutik vil ou yo, sou entènèt: ou kòmande, lajan ou rete pwoteje, ou al pran li nan kontwa a oswa yo livre l ba ou.",
    location: "Sid, Ayiti",
    scroll: "Desann pou w dekouvri",
  },

  content: {
    intro:
      "Prelakay mete boutik vil ou yo sou entènèt. Ou jwenn pwodui a toupre w, ou peye ak mwayen peman lokal ak entènasyonal, lajan ou rete pwoteje, epi ou al pran li nan kontwa a oswa yo livre l ba ou.",
    label: { left: "sa nou fè pou ou", right: "apwopo" },
    blocks: [
      {
        title: "Se pa yon senp anyè",
        body: "Ou wè sa ki disponib toupre w anvan ou deplase, epi chak boutik verifye anvan li louvri vitrin li.",
      },
      {
        title: "Kòmande, pase, pran",
        body: "Ou kòmande sou entènèt, apre sa ou al pran li nan kontwa a ak yon kòd oswa yon QR. Ou pito rete lakay ou? Yon livrè patnè pote kòmand lan ba ou.",
      },
      {
        title: "Lajan ou rete pwoteje",
        body: "Ou peye ak PrelakayPay, wallet ki entegre a, ak mwayen peman lokal oswa ak kat. Depi lòt bò dlo, ou ka peye panye yon fanmi tou.",
      },
    ],
    cta: { label: "Jwenn pwodui mwen", href: "https://app.prelakay.com" },
  },
  services: {
    label: { left: "ak Prelakay, ou ka…", right: "sèvis" },
    words: [
      { slug: "chercher", label: "chèche" },
      { slug: "comparer", label: "konpare" },
      { slug: "commander", label: "kòmande" },
      { slug: "payer", label: "peye" },
      { slug: "retirer", label: "retire" },
      { slug: "recevoir", label: "resevwa" },
      { slug: "offrir", label: "ofri" },
    ],
  },
  work: {
    label: { left: "kijan sa mache", right: "achtè, machann, livrè" },
    statement: ["Fèt", "an Ayiti,", "pou", "vil ou."],
    roles: [
      {
        id: "acheteurs",
        title: "Ou achte",
        steps: [
          "Chèche pwodui ou nan boutik vil ou yo: w ap konnen ki kote pou w al pran l.",
          "Peye ak PrelakayPay, mwayen peman lokal oswa ak kat. Lajan ou rete pwoteje.",
          "Al pran li nan kontwa a ak kòd ou, oswa fè yo livre l ba ou. Depi lòt bò dlo, peye panye yon fanmi.",
        ],
        cta: { label: "Kòmanse achte", href: "https://app.prelakay.com" },
      },
      {
        id: "vendeurs",
        title: "Ou vann",
        steps: [
          "Anrejistre biznis ou epi fè verifikasyon idantite a (KYC).",
          "Mete pwodui ou yo sou entènèt epi swiv estatistik ou yo.",
          "Prepare kòmand lan: lajan an rive sou PrelakayPay ou apre retrè a oswa livrezon an.",
        ],
        cta: { label: "Anrejistre biznis mwen", href: "https://vendeurs.prelakay.com" },
      },
      {
        id: "livreurs",
        title: "Ou livre",
        steps: [
          "Kreye kont ou epi fè verifikasyon idantite a (KYC): 18 an oswa plis, sou moto, sou bisiklèt oswa nan machin.",
          "Chwazi kous ou yo, toupre lakay ou: chak kous montre sa l ap rapòte anvan ou aksepte l.",
          "Remèt koli a, tape kòd kliyan an: yo peye w pou chak kous, san ou pa avanse anyen.",
        ],
        cta: { label: "Vin livrè patnè", href: "https://partenaires.prelakay.com" },
      },
    ],
    logosLabel: "Jwenn yo sou platfòm nou an",
    logosA11y: { newTab: "nouvo onglè", shop: "Boutik", writeTo: "ekri bay", partner: "" },
  },
  contact: {
    title: ["Vil ou", "ap tann ou", "sou Prelakay."],
    storesLabel: "Talè konsa nan magazen aplikasyon yo",
    soon: "Ap vini",
    googlePlay: { small: "Disponib sou", name: "Google Play" },
    appStore: { small: "Telechaje sou", name: "App Store" },
  },
  blog: {
    base: "/blog",
    title: "Jounal Prelakay.",
    intro: "Blog Prelakay la: kote nou pataje konsèy, kote pwojè a rive ak ti trik.",
    empty: "Premye atik yo ap vini talè.",
    back: "Retounen nan akèy",
    latest: "Dènye atik yo",
    all: "Tout atik yo",
    prev: "Atik anvan an",
    next: "Atik apre a",
    read: "Li atik la",
    draft: "Bouyon",
    backToBlog: "Tout atik yo",
    views: { one: "vi", other: "vi" },
    share: {
      button: "Pataje",
      title: "Pataje atik sa a",
      sendWith: "Voye ak",
      sms: "SMS",
      link: "Lyen atik la",
      copy: "Kopye",
      copied: "Kopye",
      close: "Fèmen",
      text: "Pou li sou Prelakay:",
      newTab: "(nouvo onglè)",
    },
    index: {
      all: "Tout",
      filter: "Filtre pa tag",
      subscribe: "Resevwa nouvèl yo",
      search: "Chèche yon atik",
      clear: "Efase rechèch la",
      sort: "Klase pa dat",
      newest: "Pi resan",
      oldest: "Pi ansyen",
      pinned: "Epengle",
      none: "Pa gen atik ki koresponn.",
      reset: "Wè tout atik yo",
      suggestions: "Sijesyon",
      kinds: { article: "Atik", section: "Pasaj", tag: "Tag" },
      close: "Pa gen atik ki koresponn egzakteman. Men sa ki pi pre yo.",
      featured: "Atik alaune",
      count: { one: "atik", other: "atik" },
    },
    frenchOnly: "Atik sa a ekri an franse.",
  },
  footer: {
    logoAlt: "Prelakay",
    navLabel: "Pye paj",
    newTab: "(nouvo onglè)",
    langTitle: "Lang",
    tagline: "Ou toujou ap chèche pwodui ou?",
    cta: { label: "Louvri Prelakay", href: "https://app.prelakay.com" },
    columns: [
      {
        title: "Prelakay",
        links: [
          { label: "Akèy", href: "/" },
          { label: "Kijan sa mache", href: "/#boutiques" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        title: "Kòmanse",
        links: [
          { label: "Achte", href: "/acheter" },
          { label: "Vann", href: "/vendre" },
          { label: "Livre", href: "/livrer" },
        ],
      },
      {
        title: "Resous",
        links: [
          { label: "Blog", href: "/blog" },
          { label: "Dokimantasyon", href: "" },
          { label: "Mak", href: "" },
        ],
      },
    ],
    soon: "talè",
    legalTitle: "Legal",
    legalBase: "/legal/",
    helpTitle: "Sant èd",
    email: "contactez-nous@prelakay.com",
    support: { label: "Sipò WhatsApp", url: "https://wa.me/50931341428", image: "/images/social/ws.png" },
    followTitle: "Swiv nou",
    newsletter: {
      title: "Nouvèl yo, nan bwat imèl ou.",
      text: "Nouvo boutik, konsèy pou byen achte, lansman aplikasyon yo: resevwa sa ki pi enpòtan sou Prelakay.",
      label: "Imèl ou",
      placeholder: "ou@egzanp.com",
      submit: "Enskri",
      sending: "N ap voye…",
      invalid: "Verifye adrès imèl ou.",
      consent: "Mwen dakò resevwa imèl Prelakay. Ou ka dezabòne ak yon sèl klik, nenpòt ki lè.",
      consentMissing: "Tcheke bwat la pou w resevwa imèl nou yo.",
      captcha: "Verifikasyon an ap fèt. Eseye ankò nan yon ti moman.",
      captchaBox: "Tcheke bwat « Verify you are human » nan, epi eseye ankò.",
      ok: "Nou pran l: na wè talè nan bwat imèl ou.",
      error: "Enskripsyon an pa mache. Eseye ankò nan yon ti moman.",
      soon: "Enskripsyon yo ap louvri talè konsa. Tounen vin wè nou!",
    },
    since: 2026,
    owner: "Prelakay LLC",
    backToTop: "Monte anlè",
  },
  seo: {
    blog: {
      title: "Blog: byen achte, byen vann",
      description: "Konsèy pou achte san tèt chaje, vann plis epi swiv tout nouvèl boutik Prelakay yo.",
    },
  },
  doc: { toc: "Rezime", anchor: "Kopye lyen seksyon sa a", copied: "Lyen an kopye", minutes: "min lekti" },
  legal: {
    updated: "Mizajou",
    back: "Akèy",
    frenchOnly: "Tèks legal nou yo egziste an franse sèlman: se vèsyon franse sa a ki konte.",
    source: "Tèks sa a disponib tou nan aplikasyon Prelakay la. Ou gen yon kesyon? Ekri nou nan contactez-nous@prelakay.com.",
  },
  notFound: {
    title: "Nou pa jwenn paj la (erè 404)",
    before: "Paj sa a pa egziste (poko). Tankou yon pwodui ou chèche toupatou… men isit la, nou ka ede w. Retounen nan ",
    home: "akèy la",
    after: " oswa chèche dirèkteman:",
    label: "Chèche pwodui ou",
    placeholder: "Yon telefòn, diri, soulye…",
    submit: "Chèche",
    searchUrl: "https://app.prelakay.com/search?q=",
    logoAlt: "Prelakay",
  },
};
