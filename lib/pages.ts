/**
 * Pages pour les liens de Google (docs/PLAN.md §2 bis) : /acheter, /vendre, /livrer, /support, /legal,
 * dans chaque langue. Hors de la barre, reliées par le pied de page (Acheter, Vendre, Livrer, « Tous les
 * documents », « Toutes les réponses ») et par le plan du site (SAGA, 24 déc. 2026). Rien n'est écrit ici : le texte est assemblé à
 * partir de « Comment ça marche » (content › work.roles), de la FAQ (data/faq/) et des documents légaux.
 */
import { getLanding } from "@/content";
import { getFaq } from "@/lib/faq";
import { getPost } from "@/lib/blog";
import { LEGAL_DOCS } from "@/lib/legal";
import { localePath, type Locale } from "@/lib/i18n";
import { tocFromMarkdown, type TocItem } from "@/lib/toc";

export const INFO_PAGES = ["acheter", "vendre", "livrer", "support", "legal"] as const;
export type InfoPageId = (typeof INFO_PAGES)[number];

/** Rôle de « Comment ça marche » et questions de la FAQ reprises sur chaque page (dans cet ordre). */
const SOURCES: Record<InfoPageId, { role?: string; faq: string[] | "all"; article?: string }> = {
  acheter: { role: "acheteurs", faq: ["application", "proche", "argent-protege", "paiement", "retrait", "livraison"] },
  vendre: { role: "vendeurs", faq: ["vendre"], article: "devenir-store-partenaire" },
  livrer: { role: "livreurs", faq: ["livrer"] },
  support: { faq: "all" },
  legal: { faq: [] },
};

export type InfoAction = { label: string; href: string };

export type InfoPage = {
  id: InfoPageId;
  title: string;
  description: string;
  eyebrow: string;
  source: string;
  toc: TocItem[];
  actions: InfoAction[];
};

/** Un texte de la FAQ ne doit pas être lu comme du Markdown (astérisques, crochets, chevrons). */
const md = (s: string) => s.replace(/([\\`*_[\]<>#|])/g, "\\$1");

export function getInfoPage(id: InfoPageId, lang: Locale): InfoPage {
  const landing = getLanding(lang);
  const page = landing.pages[id];
  const labels = landing.pages.labels;
  const src = SOURCES[id];
  const role = src.role ? landing.work.roles.find((r) => r.id === src.role) : undefined;
  const faq = getFaq(lang).items;
  const questions = src.faq === "all" ? faq : src.faq.flatMap((q) => faq.filter((it) => it.id === q));

  const parts: string[] = [md(page.description)];
  const actions: InfoAction[] = [];

  if (role) {
    parts.push(`## ${labels.how}`, role.steps.map((s, i) => `${i + 1}. ${md(s)}`).join("\n"));
    actions.push({ label: role.cta.label, href: role.cta.href });
  }

  if (questions.length > 0) {
    parts.push(`## ${labels.faq}`, ...questions.map((q) => `### ${md(q.q)}\n\n${md(q.r)}`));
  }

  if (id === "support") {
    const email = landing.footer.email;
    const wa = landing.footer.support;
    parts.push(`## ${labels.contact}`, `- ${labels.email} : [${email}](mailto:${email})\n- [${wa.label}](${wa.url})`);
    actions.push({ label: email, href: `mailto:${email}` }, { label: wa.label, href: wa.url });
  }

  if (id === "legal") {
    parts.push(`## ${labels.docs}`, LEGAL_DOCS.map((d) => `- [${md(d.title)}](${localePath(lang, `/legal/${d.slug}`)})`).join("\n"));
  }

  // Article en français seulement : le lien pointe vers sa version /fr.
  const post = src.article ? getPost(src.article, "fr") : undefined;
  if (post) parts.push(`## ${labels.read}`, `[${md(post.title)}](${post.href})`);

  const source = parts.join("\n\n");
  return {
    id,
    title: page.title,
    description: page.description,
    eyebrow: role?.title ?? landing.footer.logoAlt,
    source,
    toc: tocFromMarkdown(source),
    actions,
  };
}
