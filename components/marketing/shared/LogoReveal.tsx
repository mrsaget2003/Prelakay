"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { PARTNER_CARD, STORE_LOGOS } from "@/lib/logos";
import styles from "./LogoReveal.module.css";

/**
 * Grille des logos des boutiques (data/images/logo-reveal.json).
 * Entrée : chaque tuile se découvre par un masque qui descend (clip-path), le logo remonte de quelques
 * pixels dedans ; une fois, à l'arrivée de la grille. Mouvement réduit : tout est là d'emblée.
 * Le logo seul, sans nom écrit (le nom sert au texte alternatif) ; `lien` dans le JSON = logo cliquable.
 * Aucun logo dans le JSON → rien n'est affiché (pas d'emplacement vide en ligne).
 * Après les logos, une tuile « + » (JSON › partenaire) : infobulle « Devenir partenaire » au survol et
 * au focus (écrite dans la tuile sur écran tactile) ; le clic ouvre un e-mail à partenaires@prelakay.com,
 * sujet et message pré-remplis.
 */
export function LogoReveal({ label, className }: { label: string; className?: string }) {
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
          .from(q("[data-logo-img]"), { yPercent: 18, duration: 0.8, ease: EASE.out, stagger: 0.08, clearProps: "transform" }, 0.1);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  if (STORE_LOGOS.length === 0) return null;

  return (
    <div ref={root} className={className}>
      <p className={styles.label}>{label}</p>
      <ul className={styles.grid}>
        {STORE_LOGOS.map((logo) => (
          <li key={logo.src} className={styles.item}>
            {logo.href ? (
              <a
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.mark} ${styles.link}`}
                aria-label={logo.name ? `${logo.name} (nouvel onglet)` : "Boutique (nouvel onglet)"}
                data-logo-mark
              >
                <Image src={logo.src} alt="" fill sizes="(max-width: 767px) 30vw, 120px" className={`${styles.img} ${styles[logo.treatment]}`} data-logo-img />
              </a>
            ) : (
              <div className={styles.mark} data-logo-mark>
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  sizes="(max-width: 767px) 30vw, 120px"
                  className={`${styles.img} ${styles[logo.treatment]}`}
                  data-logo-img
                />
              </div>
            )}
          </li>
        ))}
        {PARTNER_CARD && (
          <li className={`${styles.item} ${styles.partnerItem}`}>
            <a
              href={PARTNER_CARD.href}
              className={`${styles.mark} ${styles.link} ${styles.partner}`}
              aria-label={`${PARTNER_CARD.label} : écrire à ${PARTNER_CARD.email}`}
              aria-describedby={tipId}
              data-logo-mark
            >
              <span className={styles.plus} aria-hidden="true" />
              <span className={styles.partnerText} aria-hidden="true">
                {PARTNER_CARD.label}
              </span>
            </a>
            <span id={tipId} role="tooltip" className={styles.tip}>
              {PARTNER_CARD.label}
            </span>
          </li>
        )}
      </ul>
    </div>
  );
}
