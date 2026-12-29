import { existsSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import type { NextConfig } from "next";
import { SHORT_LINKS } from "./lib/redirects";
import { DEFAULT_LOCALE, LANG_COOKIE, LOCALES } from "./lib/i18n";

/**
 * Langues (lib/i18n.ts) : toute adresse sans langue (/blog, /legal/…) part vers la même page dans la
 * langue choisie au pied de page (cookie PK_LANG), sinon en français : /blog → /fr/blog.
 * L'accueil fait exception : / affiche l'accueil français sans redirection (réécriture plus bas), pour
 * que Google y voie la page d'accueil du site et en lise le nom « Prelakay » ; cookie en ou kr → /en, /kr.
 * Exclus : les adresses qui commencent déjà par une langue, /api, /_next et tout fichier (un point dans
 * l'adresse : /robots.txt, /images/…, /favicon.ico). Redirections temporaires (307) : la destination
 * dépend du visiteur.
 */
const NO_LOCALE = `(?!(?:${LOCALES.join("|")}|api|_next)(?:/|$))[^.]+`;
const OTHERS = LOCALES.filter((l) => l !== DEFAULT_LOCALE);
const cookie = (value: string) => [{ type: "cookie" as const, key: LANG_COOKIE, value }];

const localeRedirects = [
  ...OTHERS.map((l) => ({ source: "/", has: cookie(l), destination: `/${l}`, permanent: false })),
  ...OTHERS.map((l) => ({ source: `/:path(${NO_LOCALE})`, has: cookie(l), destination: `/${l}/:path`, permanent: false })),
  { source: `/:path(${NO_LOCALE})`, destination: `/${DEFAULT_LOCALE}/:path`, permanent: false },
];

/**
 * Photos réellement présentes dans public/images/assets/ (chemins relatifs, ex. « hero/hero-main.webp »).
 * Les chemins des JSON de data/images/ sont écrits d'avance : une photo ne s'affiche que si son fichier
 * est là, sinon la page garde le fond Lagon (pas d'image cassée). La liste est relue à chaque démarrage
 * (npm run dev) et à chaque construction du site : après avoir déposé une photo en local, relancez `npm run dev`.
 */
function assetFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  const walk = (d: string) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(webp|avif|jpe?g|png|svg)$/i.test(e.name)) out.push(relative(dir, p).split("\\").join("/").normalize("NFC"));
    }
  };
  walk(dir);
  return out;
}

/**
 * En-têtes de sécurité sur toutes les pages (23 déc. 2026). Pas encore de Content-Security-Policy : elle
 * doit lister Turnstile et le beacon Cloudflare, à poser et tester d'abord en mode « report-only ».
 */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Pas de pastille « N » de Next.js en local (demande de SAGA, 23 déc. 2026).
  devIndicators: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  env: {
    MEDIA_FILES: JSON.stringify(assetFiles(join(process.cwd(), "public", "images", "assets"))),
  },
  // /acheter, /vendre, /livrer (et /fr/acheter…, pages retirées le 24 déc.) → les espaces de Prelakay
  // (lib/redirects.ts), puis les langues.
  async redirects() {
    const short = Object.entries(SHORT_LINKS).flatMap(([source, destination]) => [
      { source, destination, permanent: false },
      { source: `/:lang(${LOCALES.join("|")})${source}`, destination, permanent: false },
    ]);
    // Anciennes adresses signalées en 404 par Google (29 déc. 2026). Avec ou sans langue.
    const old = Object.entries({ "/legal": "/legal/conditions", "/about/blog": "/blog", "/credits": "/legal/mentions" }).flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      { source: `/:lang(${LOCALES.join("|")})${source}`, destination: `/:lang${destination}`, permanent: true },
    ]);
    return [...short, ...old, ...localeRedirects];
  },
  // / affiche l'accueil français (son adresse canonique est /, voir lib/seo.ts › pageUrl).
  async rewrites() {
    return [{ source: "/", destination: `/${DEFAULT_LOCALE}` }];
  },
};

export default nextConfig;
