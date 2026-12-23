"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { PARTNER_CARD, STORE_LOGOS } from "@/lib/logos";
import styles from "./LogoReveal.module.css";

/**
 * Grille des logos des boutiques (data/images/logo-reveal.json).
 * Entrée : chaque tuile se découvre par un masque qui descend (clip-path), le logo se pose (léger zoom
 * qui se résorbe) ; une fois, à l'arrivée de la grille. Mouvement réduit : tout est là d'emblée.
 * Le nom de la boutique s'affiche en infobulle au survol, au focus clavier et au toucher (il sert aussi
 * de nom accessible) ; `lien` dans le JSON = logo cliquable.
 * Aucun logo dans le JSON → rien n'est affiché (pas d'emplacement vide en ligne).
 * Après les logos, une tuile « + » (JSON › partenaire) : infobulle « Devenir partenaire » au survol et
 * au focus (écrite dans la tuile sur écran tactile) ; le clic ouvre un e-mail à partenaires@prelakay.com,
 * sujet et message pré-remplis.
 */
/** Libellés lus par les lecteurs d'écran, dans la langue de la page ; partner vide = texte du JSON. */
export type LogoA11y = { newTab: string; shop: string; writeTo: string; partner: string };

export function LogoReveal({ label, a11y, className }: { label: string; a11y: LogoA11y; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const tipId = useId();

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(el);
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        tl.fromTo(
          q("[data-logo-mark]"),
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: EASE.inOut, stagger: 0.08, clearProps: "clipPath" },
        )
          .from(q("[data-logo-img]"), { scale: 1.12, duration: 0.8, ease: EASE.out, stagger: 0.08, clearProps: "transform,scale" }, 0.1);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  if (STORE_LOGOS.length === 0) return null;
  const partnerLabel = a11y.partner || PARTNER_CARD?.label || "";

  return (
    <div ref={root} className={className}>
      <p className={styles.label}>{label}</p>
      <ul className={styles.grid}>
        {STORE_LOGOS.map((logo) => {
          const img = (
            <Image src={logo.src} alt="" fill sizes="(max-width: 767px) 30vw, 120px" className={`${styles.img} ${styles[logo.treatment]} ${styles[logo.fit]}`} data-logo-img />
          );
          return (
            <li key={logo.src} className={styles.item}>
              {logo.href ? (
                <a
                  href={logo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.mark} ${styles.link}`}
                  aria-label={`${logo.name || a11y.shop} (${a11y.newTab})`}
                  data-logo-mark
                >
                  {img}
                </a>
              ) : (
                // Focusable pour que l'infobulle s'ouvre aussi au clavier et au toucher.
                <div className={styles.mark} role="img" aria-label={logo.name || a11y.shop} tabIndex={logo.name ? 0 : undefined} data-logo-mark>
                  {img}
                </div>
              )}
              {logo.name && (
                <span className={styles.tip} aria-hidden="true">
                  {logo.name}
                </span>
              )}
            </li>
          );
        })}
        {PARTNER_CARD && (
          <li className={`${styles.item} ${styles.partnerItem}`}>
            <a
              href={PARTNER_CARD.href}
              className={`${styles.mark} ${styles.link} ${styles.partner}`}
              aria-label={`${partnerLabel} : ${a11y.writeTo} ${PARTNER_CARD.email}`}
              aria-describedby={tipId}
              data-logo-mark
            >
              <span className={styles.plus} aria-hidden="true" />
              <span className={styles.partnerText} aria-hidden="true">
                {partnerLabel}
              </span>
            </a>
            <span id={tipId} role="tooltip" className={styles.tip}>
              {partnerLabel}
            </span>
          </li>
        )}
      </ul>
    </div>
  );
}
