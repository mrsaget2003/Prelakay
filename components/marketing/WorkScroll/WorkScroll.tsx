"use client";

import { useRef } from "react";
import { MediaSlot } from "@/components/media/MediaSlot";
import { SectionLabel } from "@/components/marketing/shared/SectionLabel";
import { LogoReveal } from "@/components/marketing/shared/LogoReveal";
import { PillCTA } from "@/components/marketing/shared/PillCTA";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import type { LandingContent } from "@/content/landing.fr";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/lib/icons";
import styles from "./WorkScroll.module.css";

const CARDS = [1, 2, 3, 4, 5, 6];

/** Une icône pleine par public (Font Awesome, comme l'application). */
const ROLE_ICONS: Record<string, IconName> = { acheteurs: "bagShopping", vendeurs: "store", livreurs: "motorcycle" };

/**
 * #5 « Comment ça marche » (structure de itsasidejob.com « we've done a lot »).
 * Phrase collante et logos des boutiques à gauche ; à droite, trois blocs — vous achetez, vous vendez,
 * vous livrez — de trois étapes chacun, avec leur bouton vers l'application.
 * Les photos ne passent plus par-dessus le texte (demande de SAGA, 22 déc. : elles empêchaient la
 * lecture) : elles défilent dans une bande inclinée, sous les blocs, sur toutes les tailles d'écran.
 * Mouvement réduit : bande remplacée par une grille immobile.
 */
export function WorkScroll({ content }: { content: LandingContent["work"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        q("[data-role]").forEach((role) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: role, start: "top 85%", once: true } });
          tl.from(role.querySelector("[data-role-head]"), { y: 24, autoAlpha: 0, duration: 0.8, ease: EASE.out })
            .from(role.querySelectorAll("[data-role-step]"), { y: 16, autoAlpha: 0, duration: 0.6, ease: EASE.out, stagger: 0.08 }, 0.15)
            .from(role.querySelector("[data-role-cta]"), { y: 8, autoAlpha: 0, duration: 0.5, ease: EASE.out }, 0.45);
        });

        const band = q("[data-work-band]")[0] as HTMLElement;
        gsap.fromTo(
          band,
          { x: () => window.innerWidth * 0.2 },
          {
            x: () => -(band.scrollWidth - window.innerWidth * 0.8),
            ease: "none",
            scrollTrigger: { trigger: band, start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="boutiques" className={styles.work} aria-labelledby="boutiques-title">
      <div className={styles.labelRow}>
        <SectionLabel left={content.label.left} right={content.label.right} id="boutiques-title" />
      </div>

      <div className={styles.body}>
        <div className={styles.left}>
          <div className={styles.statementWrap}>
            <p className={styles.statement}>
              {content.statement.map((line) => (
                <span key={line} className={styles.line}>
                  {line}
                </span>
              ))}
            </p>
          </div>

          <LogoReveal label={content.logosLabel} a11y={content.logosA11y} className={styles.logos} />
        </div>

        <div className={styles.right}>
          {content.roles.map((role, r) => (
            <article key={role.id} id={role.id} className={styles.role} data-role>
              <header className={styles.roleHead} data-role-head>
                <span className={styles.roleIndex} aria-hidden="true">
                  {String(r + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.roleTitle}>{role.title}</h3>
                <span className={styles.roleIcon} aria-hidden="true">
                  <Icon name={ROLE_ICONS[role.id] ?? "bagShopping"} />
                </span>
              </header>
              <ol className={styles.steps}>
                {role.steps.map((step, i) => (
                  <li key={step} className={styles.step} data-role-step>
                    <span className={styles.stepNum} aria-hidden="true">
                      {i + 1}
                    </span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
              <div data-role-cta>
                <PillCTA href={role.cta.href}>{role.cta.label}</PillCTA>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bande de photos inclinée : sous le texte, jamais par-dessus. */}
      <div className={styles.bandWrap} aria-hidden="true">
        <div className={styles.band} data-work-band>
          {CARDS.map((n) => (
            <div key={n} className={styles.bandCard}>
              <MediaSlot slot={`work-${n}`} quiet sizes="(max-width: 767px) 62vw, 28vw" className={styles.cardMedia} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
