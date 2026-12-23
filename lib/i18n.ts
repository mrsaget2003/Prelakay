/**
 * Langues de la landing (demande de SAGA, 23 déc. 2026) : www.prelakay.com/fr, /en et /kr, le français
 * par défaut. Aucune bibliothèque : le segment [lang] d'App Router (app/[lang]/) et des redirections de
 * next.config.ts. « kr » est l'adresse choisie par SAGA pour le créole haïtien ; le code de langue
 * normalisé reste « ht » (attribut lang, hreflang, Google).
 *
 * Le choix fait dans le pied de page est gardé dans le cookie PK_LANG : une adresse sans langue
 * (/, /blog…) renvoie vers la dernière langue choisie, sinon vers /fr.
 */

export const LOCALES = ["fr", "en", "kr"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fr";
export const LANG_COOKIE = "PK_LANG";

export const hasLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

/** Code BCP 47 : <html lang>, hreflang, inLanguage. */
export const HTML_LANG: Record<Locale, string> = { fr: "fr", en: "en", kr: "ht" };

/** og:locale (aperçus Facebook, WhatsApp…). */
export const OG_LOCALE: Record<Locale, string> = { fr: "fr_HT", en: "en_US", kr: "ht_HT" };

/** Nom de chaque langue, écrit dans sa propre langue (sélecteur du pied de page). */
export const LANG_NAME: Record<Locale, string> = { fr: "Français", en: "English", kr: "Kreyòl" };

/** Préfixe un chemin du site par la langue : "/" → "/fr", "/blog" → "/fr/blog", "/#faq" → "/fr#faq". */
export function localePath(lang: Locale, path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (path === "/") return `/${lang}`;
  if (path.startsWith("/#") || path.startsWith("/?")) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path}`;
}

/** Même page dans une autre langue : remplace le premier segment de l'adresse. */
export function switchLocalePath(pathname: string, lang: Locale): string {
  const parts = pathname.split("/");
  if (parts[1] && hasLocale(parts[1])) parts[1] = lang;
  else parts.splice(1, 0, lang);
  return parts.join("/") || `/${lang}`;
}
