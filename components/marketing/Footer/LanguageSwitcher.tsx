"use client";

import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { HTML_LANG, LANG_COOKIE, LANG_NAME, LOCALES, switchLocalePath, type Locale } from "@/lib/i18n";
import styles from "./Footer.module.css";

/**
 * Choix de la langue (pied de page) : Français · English · Kreyòl. Chaque lien mène à la même page dans
 * l'autre langue (/fr/blog → /en/blog) et garde le choix dans un cookie, pour qu'une adresse sans langue
 * (www.prelakay.com/) renvoie vers cette langue la prochaine fois (next.config.ts).
 * Liens simples (<a>) : changer de langue recharge la page, qui change de racine (app/[lang]).
 */
/** Garde la langue choisie un an (lue par les redirections de next.config.ts). */
function remember(lang: Locale) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() || `/${current}`;
  return (
    <nav className={styles.langs} aria-label={label}>
      <Icon name="globe" className={styles.langIcon} />
      <ul className={`${styles.langList} hl-group`}>
        {LOCALES.map((lang) => (
          <li key={lang}>
            {lang === current ? (
              <span className={styles.langOn} aria-current="true" lang={HTML_LANG[lang]}>
                {LANG_NAME[lang]}
              </span>
            ) : (
              <a
                href={switchLocalePath(pathname, lang)}
                hrefLang={HTML_LANG[lang]}
                lang={HTML_LANG[lang]}
                className={`${styles.langLink} hl`}
                onClick={() => remember(lang)}
              >
                {LANG_NAME[lang]}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
