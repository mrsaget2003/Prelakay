import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { LEGAL_DOCS } from "@/lib/legal";
import { tocFromMarkdown, type TocItem } from "@/lib/toc";

/**
 * Textes légaux de la landing : copie de data/legal/*.md de l'application (CLAUDE.md règle 8 : la
 * source reste l'application, cette copie se resynchronise à la main). En-tête `title`, `updated`.
 * Lecture du disque : composants serveur seulement.
 */
export type LegalDoc = { slug: string; title: string; updated?: string; body: string; toc: TocItem[] };

const DIR = join(process.cwd(), "data", "legal");

export function getLegalDoc(slug: string): LegalDoc | undefined {
  const meta = LEGAL_DOCS.find((d) => d.slug === slug);
  const path = join(DIR, `${slug}.md`);
  if (!meta || !existsSync(path)) return undefined;
  const src = readFileSync(path, "utf8");
  const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const head = Object.fromEntries(
    (fm?.[1] ?? "")
      .split(/\r?\n/)
      .map((l) => l.match(/^(\w+):\s*(.*)$/))
      .filter((m): m is RegExpMatchArray => Boolean(m))
      .map((m) => [m[1], m[2].trim()]),
  );
  const body = fm ? src.slice(fm[0].length) : src;
  const updated = /^\d{4}-\d{2}-\d{2}$/.test(head.updated ?? "") ? head.updated : undefined;
  return { slug, title: head.title || meta.title, updated, body, toc: tocFromMarkdown(body) };
}
