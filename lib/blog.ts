import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import data from "@/data/blog/blog.json";
import { stripMarkers } from "@/content/markers";
import { assetUrl } from "@/lib/media";
import { tocFromMarkdown, type TocItem } from "@/lib/toc";
import { localePath, type Locale } from "@/lib/i18n";
import { indexWords } from "@/lib/blog-search";

/**
 * Articles du blog (Sprint 4 #10), pilotés par `data/blog/blog.json` (demande de SAGA, 22 déc.) : une
 * ligne par article (slug, fichier, titre, extrait, date, catégorie, sujet, image, alt, publie) et son
 * texte en MDX dans `data/blog/md/<fichier>` (MDX choisi par SAGA, `docs/PLAN.md` §9).
 *
 * `publie: false` = brouillon : visible en développement (badge « Brouillon »), absent du site publié
 * (liste, page, plan du site). Aucun faux article publié. Lecture du disque : composants serveur seulement.
 */

const MD_DIR = join(process.cwd(), "data", "blog", "md");

export const CATEGORIES = {
  guide: { label: "Guide", tone: "lagon-500" },
  actualites: { label: "Actualités", tone: "lagon-700" },
  boutiques: { label: "Boutiques", tone: "lagon-900" },
  vendeurs: { label: "Vendeurs", tone: "black" },
} as const;

export type BlogCategory = keyof typeof CATEGORIES;

/** Nom des catégories sur /en et /kr. */
const CATEGORY_LABELS: Record<Exclude<Locale, "fr">, Record<BlogCategory, string>> = {
  en: { guide: "Guide", actualites: "News", boutiques: "Shops", vendeurs: "Sellers" },
  kr: { guide: "Gid", actualites: "Nouvèl", boutiques: "Boutik", vendeurs: "Machann" },
};

/** Ce qu'une carte affiche (sérialisable : passe d'un composant serveur au carrousel client). */
export type BlogCardData = {
  slug: string;
  /** Adresse de l’article dans la langue de la page (/fr/blog/<slug>…). */
  href: string;
  title: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  category: BlogCategory;
  categoryLabel: string;
  tone: (typeof CATEGORIES)[BlogCategory]["tone"];
  topic: string;
  cover?: string;
  coverAlt: string;
  draft: boolean;
  /** `epingle: true` dans blog.json : article mis en grand sur /blog (plusieurs : carrousel). */
  pinned: boolean;
  /** Minutes de lecture (≈ 200 mots par minute). */
  minutes: number;
};

/** Carte de /blog avec de quoi chercher dedans : intertitres et mots du texte (lib/blog-search.ts). */
export type BlogSearchData = BlogCardData & { headings: TocItem[]; words: string };

export type BlogPost = BlogCardData & { body: string; toc: TocItem[] };

type Row = {
  slug?: string;
  fichier?: string;
  titre?: string;
  extrait?: string;
  date?: string;
  categorie?: string;
  sujet?: string;
  image?: string | null;
  alt?: string;
  publie?: boolean;
  epingle?: boolean;
};

const SHOW_DRAFTS = process.env.NODE_ENV !== "production";

const FMT = {
  fr: new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
};
/** Mois en créole haïtien (les navigateurs n’ont pas tous les noms de mois « ht »). */
const KR_MONTHS = ["janv.", "fev.", "mas", "avr.", "me", "jen", "jiyè", "out", "sept.", "okt.", "nov.", "des."];

/** Date AAAA-MM-JJ écrite dans la langue de la page : « 23 déc. 2026 », « Dec 23, 2026 », « 23 des. 2026 ». */
export function formatDate(date: string, lang: Locale = "fr"): string {
  const d = new Date(`${date}T00:00:00Z`);
  if (lang === "kr") return `${d.getUTCDate()} ${KR_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return FMT[lang].format(d);
}

/** « Prelakay : 7 gestes » : le signe reste collé au mot d’avant (espace insécable). */
const glue = (text: string) => text.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

function readPost(row: Row, lang: Locale): BlogPost | null {
  const slug = (row.slug ?? "").trim();
  const file = (row.fichier ?? "").trim();
  const date = /^\d{4}-\d{2}-\d{2}$/.test(row.date ?? "") ? (row.date as string) : "";
  if (!/^[a-z0-9-]+$/.test(slug) || !file || !row.titre || !date) return null;
  const path = join(MD_DIR, file);
  if (!path.startsWith(MD_DIR) || !existsSync(path)) return null;
  const body = readFileSync(path, "utf8");
  const category: BlogCategory = (row.categorie ?? "") in CATEGORIES ? (row.categorie as BlogCategory) : "guide";
  const image = row.image?.trim();
  return {
    slug,
    href: localePath(lang, `/blog/${slug}`),
    title: glue(stripMarkers(row.titre)),
    excerpt: glue(stripMarkers(row.extrait ?? "")),
    date,
    dateLabel: formatDate(date, lang),
    category,
    categoryLabel: lang === "fr" ? CATEGORIES[category].label : CATEGORY_LABELS[lang][category],
    tone: CATEGORIES[category].tone,
    topic: stripMarkers(row.sujet ?? ""),
    cover: image && existsSync(join(process.cwd(), "public", "images", "assets", image)) ? assetUrl(image) : undefined,
    coverAlt: stripMarkers(row.alt ?? ""),
    draft: row.publie !== true,
    pinned: row.epingle === true,
    minutes: Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200)),
    body,
    toc: tocFromMarkdown(body),
  };
}

/** Articles visibles, du plus récent au plus ancien (brouillons seulement en développement). */
export function getPosts(lang: Locale = "fr"): BlogPost[] {
  return (data.articles as Row[])
    .map((row) => readPost(row, lang))
    .filter((p): p is BlogPost => p !== null && (SHOW_DRAFTS || !p.draft))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string, lang: Locale = "fr"): BlogPost | undefined {
  return getPosts(lang).find((p) => p.slug === slug);
}

/** Retire le corps et le sommaire : ce qui part vers le client (carrousel) reste léger. */
export function toCard(post: BlogPost): BlogCardData {
  const { body, toc, ...card } = post;
  void body;
  void toc;
  return card;
}

/** Carte de la page /blog, avec l’index de recherche. */
export const toSearchCard = (post: BlogPost): BlogSearchData => ({ ...toCard(post), headings: post.toc, words: indexWords(post.body) });
