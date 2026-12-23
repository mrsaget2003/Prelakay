import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import Script from "next/script";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { SoundKeys } from "@/components/motion/SoundKeys";
import { ClickSound } from "@/components/motion/ClickSound";
import { notFound } from "next/navigation";
import { getLanding } from "@/content";
import { HTML_LANG, LOCALES, hasLocale } from "@/lib/i18n";
import { SITE_URL, SITE_NAME, pageMetadata, siteJsonLd, jsonLd } from "@/lib/seo";
import "./globals.css";

/* Polices locales uniquement (aucun CDN). Fraunces + Onest préchargées ; Surgena = wordmark seulement. */
const fraunces = localFont({
  src: "../../public/fonts/_woff2/Fraunces-Variable.woff2",
  variable: "--font-heading",
  weight: "100 900",
  display: "swap",
  preload: true,
  adjustFontFallback: "Times New Roman",
});

const onest = localFont({
  src: "../../public/fonts/_woff2/Onest-Variable.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
  preload: true,
});

const surgena = localFont({
  src: "../../public/fonts/_woff2/Surgena-SemiBold.woff2",
  variable: "--font-wordmark",
  weight: "600",
  display: "swap",
  preload: true,
});

/** Une version par langue, générée à la construction (/fr, /en, /kr) ; toute autre valeur donne la 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const landing = getLanding(lang);
  return {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  ...pageMetadata({ absoluteTitle: landing.meta.title, description: landing.meta.description, path: "/", lang }),
  title: { default: landing.meta.title, template: "%s | Prelakay" },
  manifest: "/manifest.json",
  /* Icône du site (Google l'affiche à côté du nom dans les résultats) : logo blanc sur lagon,
     public/icons/, tirée de public/logo/JPG/logo-secondary-whitelogo-on-lagonbg.svg. Google demande
     un carré multiple de 48 px. */
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icons/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/icons/icon-180.png", sizes: "180x180" },
  },
  formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#fffaf7",
};

/**
 * Cloudflare Web Analytics (choix de SAGA, 23 déc. 2026) : sans cookie, donc sans bandeau de
 * consentement ; visites, pages, sources, pays, appareils et vitesse réelle des pages. Chargé seulement si
 * NEXT_PUBLIC_CF_BEACON_TOKEN existe (le jeton du site, Cloudflare › Web Analytics › Manage site).
 * Les chiffres sont relus par la console admin (prelakay-PWA, page Croissance › Site vitrine).
 */
const CF_BEACON = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

/* Avant le premier rendu : classe `js` (révélations masquées seulement si JS tourne)
   `intro-pending` (hero masqué jusqu'à ce que GSAP prenne la main, 4 s au plus) et `intro-seen`
   (l'intro longue ne rejoue pas dans la même session). */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js','intro-pending');setTimeout(function(){d.classList.remove('intro-pending')},4000);try{if(sessionStorage.getItem('pkIntroSeen'))d.classList.add('intro-seen')}catch(e){}})();`;

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const landing = getLanding(lang);
  return (
    <html lang={HTML_LANG[lang]} className={`${fraunces.variable} ${onest.variable} ${surgena.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteJsonLd()) }} />
      </head>
      <body>
        <SmoothScroll>
          {children}
          <CustomCursor labels={landing.cursor} />
          <SoundKeys />
          <ClickSound />
        </SmoothScroll>
        {CF_BEACON && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            strategy="afterInteractive"
            data-cf-beacon={JSON.stringify({ token: CF_BEACON })}
          />
        )}
      </body>
    </html>
  );
}
