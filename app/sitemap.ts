import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { LEGAL_DOCS } from "@/lib/legal";
import { getLegalDoc } from "@/lib/legal-docs";
import { HTML_LANG, LOCALES, localePath } from "@/lib/i18n";
import { SITE_URL, pageUrl } from "@/lib/seo";

/**
 * Plan du site, réduit aux pages que SAGA veut voir dans Google (24 déc. 2026) : l'accueil et le blog
 * (une adresse par langue, avec leurs versions sœurs), les articles publiés (remis le 25 déc. 2026,
 * en français seulement : c'est leur adresse canonique), puis quatre textes légaux en français
 * (SITEMAP_LEGAL). Les retours et les mentions restent en ligne, hors du plan du site.
 * La documentation s'ajoutera ici quand sa page existera.
 */
const SITEMAP_LEGAL = ["conditions", "vendeurs", "paiement", "confidentialite"];
const url = (path: string) => `${SITE_URL}${path}`;
const languages = (path: string) => ({
  languages: { ...Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], url(pageUrl(l, path))])), "x-default": url(pageUrl("fr", path)) },
});

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts().filter((p) => !p.draft);
  const latest = posts.map((p) => p.date).sort().at(-1);
  return [
    ...LOCALES.map((l) => ({ url: url(pageUrl(l, "/")), changeFrequency: "weekly" as const, priority: l === "fr" ? 1 : 0.8, alternates: languages("/") })),
    ...LOCALES.map((l) => ({
      url: url(localePath(l, "/blog")),
      ...(latest ? { lastModified: latest } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.6,
      alternates: languages("/blog"),
    })),
    ...posts.map((p) => ({ url: url(localePath("fr", `/blog/${p.slug}`)), lastModified: p.date, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...LEGAL_DOCS.filter((d) => SITEMAP_LEGAL.includes(d.slug)).map((d) => {
      const updated = getLegalDoc(d.slug)?.updated;
      return { url: url(localePath("fr", `/legal/${d.slug}`)), ...(updated ? { lastModified: updated } : {}), priority: 0.2 };
    }),
  ];
}
