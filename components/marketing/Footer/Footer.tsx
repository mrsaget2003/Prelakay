"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import { PillCTA } from "@/components/marketing/shared/PillCTA";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import { gsap, useGSAP } from "@/lib/gsap";
import { SOCIALS } from "@/lib/app-links";
import { LEGAL_DOCS } from "@/lib/legal";
import type { LandingContent } from "@/content/landing.fr";
import { Newsletter } from "./Newsletter";
import { Icon } from "@/components/ui/Icon";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { Locale } from "@/lib/i18n";
import styles from "./Footer.module.css";

/** Lien hors de l'appli Next (autre site), en <a> simple. */
const isExternal = (href: string) => /^https?:\/\//.test(href);
const noop = () => () => {};
const currentYear = () => new Date().getFullYear();

/**
 * #7 Pied de page sombre (réf. itsasidejob.com pour la grille ; logo géant de Motive ; lettre
 * d'information de zypsy). Accroche + bouton vers l'application, lettre d'information, colonnes
 * (Prelakay, Commencer + Ressources, Légal, Centre d'aide : e-mail et support WhatsApp, puis
 * « Suivre » : réseaux de data/social.json ; toute icône de réseau vient de public/images/social/) ; survol unifié : celui de la barre (.hl-group).
 * Le logo blanc (public/logo/_simple/full-logo-white.svg) sort du bas sur toute la largeur : il grandit
 * depuis le coin bas gauche pendant que le pied de page entre à l'écran (scale : rien ne bouge autour).
 * Mouvement réduit : logo directement à sa taille.
 */
export function Footer({ content, lang }: { content: LandingContent["footer"]; lang: Locale }) {
  const root = useRef<HTMLElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  // Année lue dans le navigateur (et non figée à la construction du site) : « 2026 », puis « 2026–2027 »…
  const year = useSyncExternalStore(noop, currentYear, () => content.since);
  const years = year > content.since ? `${content.since}–${year}` : `${content.since}`;

  useGSAP(
    () => {
      const el = root.current;
      const w = logo.current;
      if (!el || !w) return;
      const mm = gsap.matchMedia();
      mm.add(
        { desktop: "(prefers-reduced-motion: no-preference) and (min-width: 768px)", mobile: "(prefers-reduced-motion: no-preference) and (max-width: 767px)" },
        (ctx) => {
          const { desktop, mobile } = ctx.conditions as { desktop: boolean; mobile: boolean };
          if (!desktop && !mobile) return;
          gsap.fromTo(
            w,
            { scale: desktop ? 0.3 : 0.55 },
            { scale: 1, ease: "none", transformOrigin: "0% 100%", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.6 } },
          );
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <footer ref={root} className={styles.footer} data-theme="dark">
      <div className={styles.top}>
        <div className={styles.lead}>
          <p className={styles.tagline}>{content.tagline}</p>
          <PillCTA href={content.cta.href}>{content.cta.label}</PillCTA>
          <Newsletter content={content.newsletter} lang={lang} />
        </div>
        {/* Six groupes posés sur une grille à zones (Footer.module.css) : 4 colonnes sur bureau et tablette
            (Commencer + Ressources et Centre d'aide + Suivre empilés), 2 colonnes sur téléphone. */}
        <nav className={styles.columns} aria-label={content.navLabel}>
          {content.columns.map((col, i) => (
            <div key={col.title} className={styles.group} style={{ gridArea: ["prelakay", "commencer", "ressources"][i] }}>
              <p className={styles.colTitle}>
                <span className={styles.square} aria-hidden="true" />
                {col.title}
              </p>
              <ul className={`${styles.links} hl-group`}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {!l.href ? (
                      <span className={`${styles.link} ${styles.soonItem}`}>
                        {l.label} <span className={styles.soonTag}>{content.soon}</span>
                      </span>
                    ) : isExternal(l.href) ? (
                      <a href={l.href} className={`${styles.link} hl`}>
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className={`${styles.link} hl`}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className={styles.group} style={{ gridArea: "legal" }}>
            <p className={styles.colTitle}>
              <span className={styles.square} aria-hidden="true" />
              {content.legalTitle}
            </p>
            <ul className={`${styles.links} hl-group`}>
              <li>
                <Link href={content.legalAll.href} className={`${styles.link} hl`}>
                  {content.legalAll.label}
                </Link>
              </li>
              {LEGAL_DOCS.map((d) => (
                <li key={d.slug}>
                  <Link href={`${content.legalBase}${d.slug}`} className={`${styles.link} hl`}>
                    {d.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Centre d'aide : l'e-mail et le support WhatsApp (icône de public/images/social/). */}
          <div className={styles.group} style={{ gridArea: "aide" }}>
            <p className={styles.colTitle}>
              <span className={styles.square} aria-hidden="true" />
              {content.helpTitle}
            </p>
            <ul className={`${styles.links} hl-group`}>
              <li>
                <Link href={content.helpPage.href} className={`${styles.link} hl`}>
                  {content.helpPage.label}
                </Link>
              </li>
              <li>
                <a href={`mailto:${content.email}`} className={`${styles.link} ${styles.iconLink} hl`}>
                  <span className={styles.mailTile} aria-hidden="true">
                    <Icon name="envelope" />
                  </span>
                  <span>
                    <span className={styles.nowrap}>{content.email.split("@")[0]}</span>
                    <wbr />
                    <span className={styles.nowrap}>@{content.email.split("@")[1]}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={content.support.url} target="_blank" rel="noopener noreferrer" className={`${styles.link} ${styles.iconLink} hl`}>
                  <Image src={content.support.image} alt="" width={28} height={28} className={styles.socialImg} />
                  <span>{content.support.label}</span>
                  <span className="sr-only"> {content.newTab}</span>
                </a>
              </li>
            </ul>
          </div>

          {SOCIALS.length > 0 && (
            <div className={styles.group} style={{ gridArea: "suivre" }}>
              <p className={styles.colTitle}>
                <span className={styles.square} aria-hidden="true" />
                {content.followTitle}
              </p>
              <ul className={`${styles.links} ${styles.socials} hl-group`}>
                {SOCIALS.map((s) => (
                  <li key={s.network}>
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className={`${styles.link} ${styles.iconLink} hl`}>
                        <Image src={s.image} alt="" width={28} height={28} className={styles.socialImg} />
                        {s.label}
                        <span className="sr-only"> {content.newTab}</span>
                      </a>
                    ) : (
                      <span className={`${styles.link} ${styles.iconLink} ${styles.soonItem}`}>
                        <Image src={s.image} alt="" width={28} height={28} className={`${styles.socialImg} ${styles.socialSoon}`} />
                        {s.label} <span className={styles.soonTag}>{content.soon}</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>
      </div>

      <div ref={logo} className={styles.logo}>
        <Image src="/logo/_simple/full-logo-white.svg" alt={content.logoAlt} width={2324} height={772} sizes="100vw" className={styles.logoImg} />
      </div>

      <div className={styles.bottom}>
        <p>
          © {years} {content.owner}
        </p>
        <LanguageSwitcher current={lang} label={content.langTitle} />
        <button type="button" className={`${styles.backTop} hl-solo`} onClick={() => scrollTo(0)}>
          <Icon name="arrowUp" />
          {content.backToTop}
        </button>
      </div>
    </footer>
  );
}
