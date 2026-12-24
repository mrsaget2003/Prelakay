/**
 * Landing en créole haïtien (www.prelakay.com/kr, code de langue « ht »), traduction de
 * content/landing.fr.ts (23 déc. 2026).
 * TRADUCTION À VALIDER PAR SAGA (relecture par une personne de langue maternelle créole conseillée) :
 * même structure que le français, mêmes marqueurs. Les adresses restent celles du français : la langue
 * est ajoutée toute seule (content/index.ts). Faits : les mêmes que la version française.
 */
import type { LandingRaw } from "./landing.fr";

export const kr: LandingRaw = {
  meta: {
    title: "Prelakay | Mache ou sou entènèt",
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
    reveal: "[COPY À VALIDER] Ouvri foto yo",
    revealBack: "[COPY À VALIDER] Remete foto yo",
    intro:
      "[COPY À VALIDER] Boutik vil ou yo, sou entènèt: ou kòmande, lajan ou rete pwoteje, ou al pran li nan kontwa a oswa yo livre l ba ou.",
    location: "Sid, Ayiti",
    scroll: "Desann pou w dekouvri",
  },

  content: {
    intro:
      "Prelakay mete boutik vil ou yo sou entènèt. Ou jwenn pwodui a toupre w, ou peye ak mwayen peman lokal ak entènasyonal, lajan ou rete pwoteje, epi ou al pran li nan kontwa a oswa yo livre l ba ou.",
    label: { left: "[COPY À VALIDER] sa nou fè pou ou", right: "[COPY À VALIDER] apwopo" },
    blocks: [
      {
        title: "Se pa yon senp anyè",
        body: "Ou wè sa ki disponib toupre w anvan ou deplase, epi chak boutik verifye anvan li louvri vitrin li.",
      },
      {
        title: "[COPY À VALIDER] Kòmande, pase, pran",
        body: "[COPY À VALIDER] Ou kòmande sou entènèt, apre sa ou al pran li nan kontwa a ak yon kòd oswa yon QR. Ou pito rete lakay ou? Yon livrè patnè pote kòmand lan ba ou.",
      },
      {
        title: "Lajan ou rete pwoteje",
        body: "Ou peye ak PrelakayPay, wallet ki entegre a, ak mwayen peman lokal oswa ak kat. Depi lòt bò dlo, ou ka peye panye yon fanmi tou.",
      },
    ],
    cta: { label: "[COPY À VALIDER] Jwenn pwodui mwen", href: "https://app.prelakay.com" },
  },
  services: {
    label: { left: "[COPY À VALIDER] ak Prelakay, ou ka…", right: "[COPY À VALIDER] sèvis" },
    words: [
      { slug: "chercher", label: "[COPY À VALIDER] chèche" },
      { slug: "comparer", label: "[COPY À VALIDER] konpare" },
      { slug: "commander", label: "[COPY À VALIDER] kòmande" },
      { slug: "payer", label: "[COPY À VALIDER] peye" },
      { slug: "retirer", label: "[COPY À VALIDER] retire" },
      { slug: "recevoir", label: "[COPY À VALIDER] resevwa" },
      { slug: "offrir", label: "[COPY À VALIDER] ofri" },
    ],
  },
  work: {
    label: { left: "[COPY À VALIDER] kijan sa mache", right: "[COPY À VALIDER] achtè, machann, livrè" },
    statement: ["[COPY À VALIDER] Fèt", "an Ayiti,", "pou", "vil ou."],
    roles: [
      {
        id: "acheteurs",
        title: "[COPY À VALIDER] Ou achte",
        steps: [
          "Chèche pwodui ou nan boutik vil ou yo: w ap konnen ki kote pou w al pran l.",
          "Peye ak PrelakayPay, mwayen peman lokal oswa ak kat. Lajan ou rete pwoteje.",
          "Al pran li nan kontwa a ak kòd ou, oswa fè yo livre l ba ou. Depi lòt bò dlo, peye panye yon fanmi.",
        ],
        cta: { label: "[COPY À VALIDER] Kòmanse achte", href: "https://app.prelakay.com" },
      },
      {
        id: "vendeurs",
        title: "[COPY À VALIDER] Ou vann",
        steps: [
          "Anrejistre biznis ou epi fè verifikasyon idantite a (KYC).",
          "Mete pwodui ou yo sou entènèt epi swiv estatistik ou yo.",
          "Prepare kòmand lan: lajan an rive sou PrelakayPay ou apre retrè a oswa livrezon an.",
        ],
        cta: { label: "[COPY À VALIDER] Anrejistre biznis mwen", href: "https://vendeurs.prelakay.com" },
      },
      {
        id: "livreurs",
        title: "[COPY À VALIDER] Ou livre",
        steps: [
          "Kreye kont ou epi fè verifikasyon idantite a (KYC): 18 an oswa plis, sou moto, sou bisiklèt oswa nan machin.",
          "Chwazi kous ou yo, toupre lakay ou: chak kous montre sa l ap rapòte anvan ou aksepte l.",
          "Remèt koli a, tape kòd kliyan an: yo peye w pou chak kous, san ou pa avanse anyen.",
        ],
        cta: { label: "[COPY À VALIDER] Vin livrè patnè", href: "https://partenaires.prelakay.com" },
      },
    ],
    logosLabel: "Jwenn yo sou platfòm nou an",
    logosA11y: { newTab: "nouvo onglè", shop: "Boutik", writeTo: "ekri bay", partner: "Vin patnè" },
  },
  contact: {
    title: ["[COPY À VALIDER] Vil ou", "ap tann ou", "sou Prelakay."],
    storesLabel: "[COPY À VALIDER] Talè konsa nan magazen aplikasyon yo",
    soon: "[COPY À VALIDER] Ap vini",
    googlePlay: { small: "Disponib sou", name: "Google Play" },
    appStore: { small: "Telechaje sou", name: "App Store" },
  },
  blog: {
    base: "/blog",
    title: "[COPY À VALIDER] Jounal Prelakay.",
    intro: "Blog Prelakay la: kote nou pataje konsèy, kote pwojè a rive ak ti trik.",
    empty: "[COPY À VALIDER] Premye atik yo ap vini talè.",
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
    frenchOnly: "Atik sa a ekri an franse.",
  },
  footer: {
    logoAlt: "Prelakay",
    navLabel: "Pye paj",
    newTab: "(nouvo onglè)",
    langTitle: "Lang",
    tagline: "Ou toujou ap chèche pwodui ou?",
    cta: { label: "[COPY À VALIDER] Louvri Prelakay", href: "https://app.prelakay.com" },
    columns: [
      {
        title: "Prelakay",
        links: [
          { label: "Akèy", href: "/" },
          { label: "[COPY À VALIDER] Kijan sa mache", href: "/#boutiques" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        title: "[COPY À VALIDER] Kòmanse",
        links: [
          { label: "[COPY À VALIDER] Achte", href: "/acheter" },
          { label: "[COPY À VALIDER] Vann", href: "/vendre" },
          { label: "[COPY À VALIDER] Livre", href: "/livrer" },
        ],
      },
      {
        title: "[COPY À VALIDER] Resous",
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
    /** Pages /legal et /support (docs/PLAN.md §2 bis), en tête de leur colonne. */
    legalAll: { label: "[COPY À VALIDER] Tout dokiman yo", href: "/legal" },
    helpTitle: "Sant èd",
    helpPage: { label: "[COPY À VALIDER] Tout repons yo", href: "/support" },
    email: "contactez-nous@prelakay.com",
    support: { label: "Sipò WhatsApp", url: "https://wa.me/50931341428", image: "/images/social/ws.png" },
    followTitle: "Swiv nou",
    newsletter: {
      title: "[COPY À VALIDER] Nouvèl yo, nan bwat imèl ou.",
      text: "[COPY À VALIDER] Nouvo boutik, konsèy pou byen achte, lansman aplikasyon yo: resevwa sa ki pi enpòtan sou Prelakay.",
      label: "Imèl ou",
      placeholder: "ou@egzanp.com",
      submit: "Enskri",
      sending: "N ap voye…",
      invalid: "Verifye adrès imèl ou.",
      consent: "[COPY À VALIDER] Mwen dakò resevwa imèl Prelakay. Ou ka dezabòne ak yon sèl klik, nenpòt ki lè.",
      consentMissing: "Tcheke bwat la pou w resevwa imèl nou yo.",
      captcha: "[COPY À VALIDER] Verifikasyon an ap fèt. Eseye ankò nan yon ti moman.",
      captchaBox: "[COPY À VALIDER] Tcheke bwat « Verify you are human » nan, epi eseye ankò.",
      ok: "[COPY À VALIDER] Nou pran l: na wè talè nan bwat imèl ou.",
      error: "[COPY À VALIDER] Enskripsyon an pa mache. Eseye ankò nan yon ti moman.",
      soon: "[COPY À VALIDER] Enskripsyon yo ap louvri talè konsa. Tounen vin wè nou!",
    },
    since: 2026,
    owner: "Prelakay LLC",
    backToTop: "Monte anlè",
  },
  seo: {
    blog: {
      title: "[COPY À VALIDER] Blog: byen achte, byen vann",
      description: "[COPY À VALIDER] Konsèy pou achte san tèt chaje, vann plis epi swiv tout nouvèl boutik Prelakay yo.",
    },
  },
  pages: {
    labels: { how: "Kijan sa mache", faq: "Kesyon yo poze souvan", contact: "Ekri nou", email: "Pa imèl", docs: "Dokiman", read: "Li tou" },
    acheter: { title: "Achte", description: "[COPY À VALIDER] Jwenn pwodui ou nan boutik vil ou yo, peye ak mwayen peman lokal oswa ak kat, epi al pran l nan kontwa a oswa fè yo livre l ba ou." },
    vendre: { title: "Vann", description: "[COPY À VALIDER] Mete biznis ou sou Prelakay: anrejistre w, pibliye pwodui ou yo epi resevwa lajan an sou PrelakayPay ou apre retrè a oswa livrezon an." },
    livrer: { title: "Livre", description: "[COPY À VALIDER] Vin livrè patnè Prelakay: 18 an oswa plis, sou moto, sou bisiklèt oswa nan machin, yo peye w pou chak kous." },
    support: { title: "Sipò", description: "[COPY À VALIDER] Repons pou kesyon sou Prelakay, ak kijan pou ekri nou pa imèl oswa sou WhatsApp." },
    legal: { title: "Legal", description: "[COPY À VALIDER] Dokiman legal Prelakay yo: kondisyon itilizasyon, kondisyon vandè yo, retou, konfidansyalite, mwayen peman ak mansyon legal." },
  },
  doc: { toc: "Rezime", anchor: "Kopye lyen seksyon sa a", copied: "Lyen an kopye", minutes: "min lekti" },
  legal: {
    updated: "Mizajou",
    back: "Akèy",
    frenchOnly: "Tèks legal nou yo egziste an franse sèlman: se vèsyon franse sa a ki konte.",
    source: "[COPY À VALIDER] Tèks sa a disponib tou nan aplikasyon Prelakay la. Ou gen yon kesyon? Ekri nou nan contactez-nous@prelakay.com.",
  },
  notFound: {
    title: "Nou pa jwenn paj la (erè 404)",
    before: "[COPY À VALIDER] Paj sa a pa egziste (poko). Tankou yon pwodui ou chèche toupatou… men isit la, nou ka ede w. Retounen nan ",
    home: "akèy la",
    after: " oswa chèche dirèkteman:",
    label: "Chèche pwodui ou",
    placeholder: "Yon telefòn, diri, soulye…",
    submit: "Chèche",
    searchUrl: "[À CONFIRMER] https://app.prelakay.com/search?q=",
    logoAlt: "Prelakay",
  },
};
