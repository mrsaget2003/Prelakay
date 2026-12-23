import GithubSlugger from "github-slugger";

export type TocItem = { id: string; text: string };

/** Texte visible d'un titre Markdown (sans **, _, `, ni la syntaxe des liens). */
function plain(s: string): string {
  return s
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();
}

/**
 * Sommaire d'un texte Markdown/MDX : les titres « ## », avec les mêmes ancres que rehype-slug
 * (github-slugger, un seul compteur pour tous les titres du document, dans l'ordre).
 */
export function tocFromMarkdown(md: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let fence = false;
  for (const line of md.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    if (fence) continue;
    const m = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!m) continue;
    const text = plain(m[2]);
    const id = slugger.slug(text);
    if (m[1].length === 2) items.push({ id, text });
  }
  return items;
}
