/**
 * Texte de la landing dans la langue de la page (lib/i18n.ts). Chaque fichier garde ses adresses
 * « neutres » (/, /blog, /#faq, /legal/) : elles reçoivent ici le préfixe de la langue (/fr, /en, /kr).
 * Les liens externes restent tels quels. /acheter, /vendre, /livrer deviennent /fr/acheter… : les pages
 * de lib/pages.ts (à la racine, sans langue, ce sont des adresses courtes vers les espaces de Prelakay).
 */
import { cleanContent } from "./markers";
import { fr, type LandingRaw } from "./landing.fr";
import { en } from "./landing.en";
import { kr } from "./landing.kr";
import { DEFAULT_LOCALE, localePath, type Locale } from "@/lib/i18n";

const RAW: Record<Locale, LandingRaw> = { fr, en, kr };

/** Clés dont la valeur est une adresse du site à préfixer. */
const PATH_KEYS = new Set(["href", "home", "base", "legalBase"]);

function localize<T>(value: T, lang: Locale, key = ""): T {
  if (typeof value === "string") {
    if (!PATH_KEYS.has(key) || !value.startsWith("/")) return value;
    // Accueil français servi à la racine (lib/seo.ts › pageUrl) : le lien garde son adresse canonique.
    if (value === "/" && lang === DEFAULT_LOCALE) return value;
    return localePath(lang, value) as T;
  }
  if (Array.isArray(value)) return value.map((v) => localize(v, lang)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, lang, k)])) as T;
  }
  return value;
}

const build = (lang: Locale) => localize(cleanContent(RAW[lang]), lang);
export type Landing = ReturnType<typeof build>;

const cache = new Map<Locale, Landing>();

export function getLanding(lang: Locale): Landing {
  let out = cache.get(lang);
  if (!out) {
    out = build(lang);
    cache.set(lang, out);
  }
  return out;
}
