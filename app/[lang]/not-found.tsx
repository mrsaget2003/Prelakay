import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/marketing/Nav/Nav";
import { Radar404 } from "@/components/marketing/NotFound/Radar404";
import { Icon } from "@/components/ui/Icon";
import { lang as rootLang } from "next/root-params";
import { getLanding } from "@/content";
import { DEFAULT_LOCALE, hasLocale } from "@/lib/i18n";
import styles from "@/components/marketing/NotFound/NotFound.module.css";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false, follow: false },
};

const SEARCH_ID = "nf-search";

/**
 * #9 Page 404 (réf. iyO, remasterisée : radar de recherche autour du point « vous êtes ici »).
 * Même barre que le site, sans le pied de page (tout tient dans l'écran). La recherche est un simple
 * formulaire GET vers l'application : elle marche même sans JavaScript.
 */
export default async function NotFound() {
  // Langue de l’adresse (/fr, /en, /kr), lue sans passer par les props (next/root-params).
  const value = await rootLang();
  const landing = getLanding(hasLocale(value) ? value : DEFAULT_LOCALE);
  const t = landing.notFound;
  const action = t.searchUrl.replace(/\?q=$/, "");
  return (
    <>
      <Nav content={landing.nav} />
      <main className={styles.page} data-theme="dark">
        <h1 className="sr-only">{t.title}</h1>
        <Radar404 searchId={SEARCH_ID} />
        <div className={styles.below}>
          <Image src="/logo/_simple/secondary-logo-white.svg" alt={t.logoAlt} width={40} height={40} className={styles.mark} />
          <p className={styles.text}>
            {t.before}
            <Link href={landing.nav.home} className={styles.home}>
              {t.home}
            </Link>
            {t.after}
          </p>
          <form action={action} method="get" className={styles.form} role="search">
            <label htmlFor={SEARCH_ID} className="sr-only">
              {t.label}
            </label>
            <Icon name="search" className={styles.searchIcon} />
            <input id={SEARCH_ID} name="q" type="search" placeholder={t.placeholder} className={styles.input} autoComplete="off" required />
            <button type="submit" className={`${styles.submit} hl-solo`}>
              <span aria-hidden="true">↳ </span>
              {t.submit}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}
