import type { Metadata } from "next";
import { SOCIALS } from "@/lib/app-links";
import { landing } from "@/content/landing.fr";
import { DEFAULT_LOCALE, HTML_LANG, LOCALES, OG_LOCALE, localePath, type Locale } from "@/lib/i18n";

/**
 * SEO de la landing (docs/PLAN.md §3) : une seule adresse canonique, une image de partage par défaut,
 * et des métadonnées complètes pour chaque page (Next remplace tout le bloc openGraph d'un parent dès
 * qu'une page en déclare un : sans cette aide, une page perdrait son image ou garderait le titre de
 * l'accueil dans ses aperçus WhatsApp, Facebook et X).
 */

/** Adresse canonique (CLAUDE.md : www.prelakay.com). prelakay.com doit rediriger ici (hébergeur). */
export const SITE_URL = "https://www.prelakay.com";
export const SITE_NAME = "Prelakay";

/**
 * Image de partage par défaut : public/og-images/og-default.jpg, version allégée (≈ 220 Ko) de
 * og-images.jpg, l'original fourni par SAGA (rangé hors du dépôt, ../_retires-2026-12-29/Prelakay/). WhatsApp n'affiche pas l'aperçu au-delà d'environ 300 Ko.
 */
export const OG_DEFAULT = {
  url: "/og-images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Prelakay : les boutiques de votre ville, en ligne",
  type: "image/jpeg",
};

const X_HANDLE = "@prelakay_ht";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

/**
 * Adresse publique d'une page : comme localePath, sauf l'accueil français, servi à la racine (/) et non
 * à /fr. Google ne lit le nom du site (« Prelakay » au lieu de « prelakay.com ») que sur la page
 * d'accueil à la racine du domaine ; /fr reste ouvert, avec / pour adresse canonique.
 */
export const pageUrl = (lang: Locale, path: string) => (path === "/" && lang === DEFAULT_LOCALE ? "/" : localePath(lang, path));

type PageMeta = {
  /** Titre de la page ; le gabarit ajoute « | Prelakay ». `absoluteTitle` pour l'accueil. */
  title?: string;
  absoluteTitle?: string;
  description: string;
  /** Chemin sans la langue, ex. "/blog" (la langue est ajoutée : /fr/blog, /en/blog, /kr/blog). */
  path: string;
  lang: Locale;
  /** Contenu écrit en français seulement (articles, textes légaux) : l’adresse canonique est la version /fr. */
  frenchOnly?: boolean;
  /** Image propre à la page (couverture d'article) ; sinon l'image par défaut. */
  image?: { url: string; alt?: string; width?: number; height?: number };
  type?: "website" | "article";
  publishedTime?: string;
  noindex?: boolean;
};

export function pageMetadata(p: PageMeta): Metadata {
  const shareTitle = p.absoluteTitle ?? (p.title ? `${p.title} | ${SITE_NAME}` : SITE_NAME);
  const image = p.image ? { ...p.image, alt: p.image.alt || OG_DEFAULT.alt } : OG_DEFAULT;
  const url = pageUrl(p.lang, p.path);
  const canonical = p.frenchOnly ? pageUrl("fr", p.path) : url;
  // hreflang : chaque langue pointe vers sa version ; x-default = le français (langue par défaut).
  const languages = p.frenchOnly
    ? undefined
    : { ...Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], pageUrl(l, p.path)])), "x-default": pageUrl("fr", p.path) };
  return {
    ...(p.absoluteTitle ? { title: { absolute: p.absoluteTitle } } : p.title ? { title: p.title } : {}),
    description: p.description,
    alternates: { canonical, ...(languages ? { languages } : {}) },
    ...(p.noindex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: p.type ?? "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[p.lang],
      alternateLocale: LOCALES.filter((l) => l !== p.lang).map((l) => OG_LOCALE[l]),
      url,
      title: shareTitle,
      description: p.description,
      images: [image],
      ...(p.publishedTime ? { publishedTime: p.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: X_HANDLE,
      title: shareTitle,
      description: p.description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

/** Organization + WebSite, sur toutes les pages (docs/PLAN.md §3). Faits vérifiés seulement. */
export function siteJsonLd() {
  const orgId = `${SITE_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE_NAME,
        // Avec accent seulement ici, champ invisible : les gens qui tapent « Prélakay » trouvent le site (SAGA, 25 déc. 2026).
        alternateName: ["prelakay", "Prélakay"],
        url: SITE_URL,
        // Société créée en décembre 2025 (SAGA, 25 déc. 2026) ; le lancement public est prévu en 2027.
        foundingDate: "2025-12",
        // Logo lagon sur fond transparent : Google l'affiche sur fond blanc (le favicon blanc y serait invisible).
        logo: { "@type": "ImageObject", url: absoluteUrl("/icons/logo-lagon-512.png"), width: 512, height: 512 },
        slogan: "Cherchez-vous encore votre produit ?",
        email: landing.footer.email,
        areaServed: { "@type": "Country", name: "Haïti" },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: landing.footer.email,
            url: landing.footer.support.url,
            availableLanguage: ["fr", "ht", "en"],
          },
        ],
        sameAs: SOCIALS.map((s) => s.url).filter((u): u is string => Boolean(u)),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        // Nom affiché par Google au-dessus de l'adresse dans les résultats (« nom du site »).
        name: SITE_NAME,
        alternateName: ["prelakay", "Prélakay"],
        url: `${SITE_URL}/`,
        inLanguage: ["fr", "ht", "en"],
        publisher: { "@id": orgId },
      },
    ],
  };
}

/** Sérialise un objet JSON-LD sans laisser fermer la balise <script>. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
