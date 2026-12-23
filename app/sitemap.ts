import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { LEGAL_DOCS } from "@/lib/legal";
import { getLegalDoc } from "@/lib/legal-docs";
import { HTML_LANG, LOCALES, localePath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";

/**
 * Plan du site. Accueil et blog : une adresse par langue (/fr, /en, /kr), chacune avec ses versions
 * sœurs (hreflang). Articles et textes légaux : écrits en français, seule l'adresse /fr y figure (les
 * autres langues la donnent comme canonique). /dev/*, la 404 et les brouillons n'y figurent jamais.
 */
const url = (path: string) => `${SITE_URL}${path}`;
const languages = (path: string) => ({
  languages: { ...Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], url(localePath(l, path))])), "x-default": url(localePath("fr", path)) },
});

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts().filter((p) => !p.draft);
  const latest = posts.map((p) => p.date).sort().at(-1);
  return [
    ...LOCALES.map((l) => ({ url: url(localePath(l, "/")), changeFrequency: "weekly" as const, priority: l === "fr" ? 1 : 0.8, alternates: languages("/") })),
    ...LOCALES.map((l) => ({
      url: url(localePath(l, "/blog")),
      ...(latest ? { lastModified: latest } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.6,
      alternates: languages("/blog"),
    })),
    ...posts.map((p) => ({ url: url(localePath("fr", `/blog/${p.slug}`)), lastModified: p.date, priority: 0.5 })),
    ...LEGAL_DOCS.map((d) => {
      const updated = getLegalDoc(d.slug)?.updated;
      return { url: url(localePath("fr", `/legal/${d.slug}`)), ...(updated ? { lastModified: updated } : {}), priority: 0.2 };
    }),
  ];
}
