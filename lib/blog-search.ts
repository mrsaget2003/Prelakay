import type { BlogSearchData } from "@/lib/blog";

/**
 * Recherche du blog, sans service ni bibliothèque (29 déc. 2026). Module pur, dans le navigateur.
 * Tolère accents, fautes de frappe, mots en cours de frappe, pluriels et mots proches (« payer » trouve
 * « argent »), y compris tapés en anglais ou en créole : les articles sont en français.
 * Classement : titre, puis sujet, catégorie, intertitres, extrait et texte.
 */

/** Mots trop courants pour chercher. */
const STOP = new Set(
  "a ai au aux avec c ce ces cette d dans de des du elle en est et il je l la le les leur leurs lui m ma mais me mes mon n ne nos notre nous on ou par pas pour qu que qui s sa se ses son sont sur t te tu un une vos votre vous y the of to and for in is it my your with nan ak pou yo ki se mwen ou yon".split(" "),
);

/** Mots proches : chercher l'un trouve les autres. Sans accents. */
const GROUPS = [
  "payer paiement paye argent portefeuille wallet prelakaypay moncash natcash carte rembourser pay payment money card refund peye peman lajan kob",
  "boutique store magasin commerce vendeur vendre marchand shop seller sell merchant business boutik machann vann magazen",
  "livrer livraison livreur deliver delivery courier livre livrezon",
  "acheter achat commander commande panier buy order cart purchase achte komande panye",
  "retirer retrait comptoir recuperer pickup collect rekipere kontwa",
  "don donner soutenir soutien aider donate donation support help sipote ede bay",
  "etranger diaspora proche famille abroad overseas family relative etranje dyaspora fanmi pwoch",
  "avis note commentaire review rating feedback opinion",
  "confiance securite proteger protege arnaque fraude badge verifie trust safe security scam verified konfyans sekirite",
  "inscrire inscription devenir ouvrir rejoindre register signup join become open enskri vini louvri",
].map((g) => g.split(" "));

export const plain = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/œ/gi, "oe")
    .toLowerCase();

const tokens = (s: string) => plain(s).split(/[^a-z0-9]+/).filter(Boolean);

/** Mots uniques d'un texte, pour l'index (côté serveur, lib/blog.ts). */
export const indexWords = (s: string) => [...new Set(tokens(s))].filter((w) => w.length > 2 && !STOP.has(w)).join(" ");

/** Mots utiles d'une recherche. */
export const queryWords = (q: string) => tokens(q).filter((w) => !STOP.has(w));

/** Racine grossière : boutique(s), livraison / livrer, vendeur / vendeuse. */
function stem(w: string) {
  const s = w.replace(/(ements?|ations?|aisons?|euses?|eurs?|rices?|ees?|ez|er|es|e|s|x)$/, "");
  return s.length >= 4 ? s : w;
}

/** Distance de frappe (lettre en trop, oubliée, changée ou deux lettres inversées), arrêtée à `max`. */
function near(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return false;
  let before: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    before = prev;
    prev = row;
  }
  return prev[b.length] <= max;
}

/** Ressemblance d'un mot cherché et d'un mot du texte, de 0 à 1. */
function likeness(q: string, w: string) {
  if (q === w) return 1;
  if (q.length > 1 && w.startsWith(q)) return 0.85;
  if (stem(q) === stem(w)) return 0.8;
  if (q.length < 4 || w.length < 4) return 0;
  if (w.includes(q)) return 0.6;
  const max = q.length >= 8 ? 2 : 1;
  // Première lettre juste : évite les faux amis. Aussi sur le début du mot, encore en cours de frappe.
  return q[0] === w[0] && (near(q, w, max) || (q.length >= 5 && near(q, w.slice(0, q.length), 1))) ? 0.5 : 0;
}

/** Mots proches d'un mot cherché (sans lui-même). */
const related = (q: string) =>
  q.length < 3 ? [] : GROUPS.filter((g) => g.some((w) => likeness(q, w) >= (q.length > 4 ? 0.5 : 0.8))).flat();

type Entry = { post: BlogSearchData; fields: { weight: number; words: string[] }[] };

export function buildIndex(posts: BlogSearchData[]): Entry[] {
  return posts.map((post) => ({
    post,
    fields: [
      { weight: 10, words: tokens(post.title) },
      { weight: 6, words: tokens(post.topic) },
      { weight: 5, words: tokens(post.categoryLabel) },
      { weight: 5, words: post.headings.flatMap((h) => tokens(h.text)) },
      { weight: 4, words: tokens(post.excerpt) },
      { weight: 2, words: post.words.split(" ") },
    ],
  }));
}

const best = (q: string, words: string[]) => words.reduce((m, w) => (m === 1 ? m : Math.max(m, likeness(q, w))), 0);

/**
 * Articles trouvés, du plus au moins pertinent. `close` : aucun article ne contient tous les mots, on rend
 * ceux qui en contiennent une partie.
 */
export function searchPosts(index: Entry[], query: string): { posts: BlogSearchData[]; close: boolean } {
  const words = queryWords(query);
  if (!words.length) return { posts: index.map((e) => e.post), close: false };
  const kin = words.map(related);
  const scored = index.map((e) => {
    const scores = words.map((q, i) =>
      e.fields.reduce((sum, f) => {
        const direct = best(q, f.words);
        return sum + f.weight * (direct || (kin[i].some((r) => f.words.includes(r)) ? 0.3 : 0));
      }, 0),
    );
    return { post: e.post, hits: scores.filter(Boolean).length, score: scores.reduce((a, b) => a + b, 0) };
  });
  const most = Math.max(...scored.map((s) => s.hits));
  if (!most) return { posts: [], close: false };
  const kept = scored.filter((s) => s.hits === most);
  // Un article qui n'a que le mot en passant, loin derrière le meilleur, n'est pas une réponse.
  const floor = 0.15 * Math.max(...kept.map((s) => s.score));
  return {
    posts: kept
      .filter((s) => s.score >= floor)
      .sort((a, b) => b.score - a.score)
      .map((s) => s.post),
    close: most < words.length,
  };
}

export type Suggestion =
  | { kind: "word"; text: string }
  | { kind: "tag"; text: string; category: BlogSearchData["category"] }
  | { kind: "article"; text: string; href: string; category: BlogSearchData["category"] }
  | { kind: "section"; text: string; href: string; from: string };

/** Propositions sous le champ : fin du mot, tags, articles, passages d'articles. Champ vide : les sujets. */
export function suggest(index: Entry[], query: string): Suggestion[] {
  const posts = index.map((e) => e.post);
  const tags = [...new Map(posts.map((p) => [p.category, p.categoryLabel]))];
  const words = queryWords(query);
  if (!words.length) {
    if (query.trim()) return [];
    return [...new Set(posts.map((p) => p.topic).filter(Boolean))].slice(0, 5).map((text) => ({ kind: "word", text }));
  }

  // Fin du mot en cours, prise dans les titres, sujets, intertitres et extraits (avec leurs accents).
  const last = tokens(query).at(-1) ?? "";
  const typing = /[\p{L}\p{N}]$/u.test(query) && last.length > 1;
  const ends = new Map<string, { text: string; n: number }>();
  if (typing)
    for (const p of posts)
      for (const raw of [p.title, p.topic, p.excerpt, ...p.headings.map((h) => h.text)].join(" ").match(/[\p{L}\p{N}]+/gu) ?? []) {
        const key = plain(raw);
        if (key.length > last.length && key.startsWith(last)) ends.set(key, { text: raw === "Prelakay" ? raw : raw.toLowerCase(), n: (ends.get(key)?.n ?? 0) + 1 });
      }
  const start = query.replace(/[\p{L}\p{N}]+$/u, "");
  const completions = [...ends.values()].sort((a, b) => b.n - a.n || a.text.length - b.text.length).slice(0, 2);

  const all = (text: string) => words.every((q) => best(q, tokens(text)) >= 0.5);
  return [
    ...completions.map((c) => ({ kind: "word" as const, text: start + c.text })),
    ...tags.filter(([, label]) => all(label)).map(([category, text]) => ({ kind: "tag" as const, text, category })),
    ...searchPosts(index, query)
      .posts.slice(0, 3)
      .map((p) => ({ kind: "article" as const, text: p.title, href: p.href, category: p.category })),
    ...posts
      .flatMap((p) => p.headings.filter((h) => all(h.text)).map((h) => ({ kind: "section" as const, text: h.text, href: `${p.href}#${h.id}`, from: p.title })))
      .slice(0, 3),
  ];
}
