/** Documents légaux du pied de page (data/legal/index.json ; textes dans l'application). */
import data from "@/data/legal/index.json";

type Doc = { slug: string; title: string; order?: number; ready?: boolean };

export const LEGAL_DOCS = (data.legal as Doc[])
  .filter((d) => d.slug && d.title && d.ready !== false)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
  .map((d) => ({ slug: d.slug, title: d.title }));
