"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { TAKE_ACTION } from "@/lib/take-action";
import type { LandingContent } from "@/content/landing.fr";
import { StoreButtons } from "./StoreButtons";
import styles from "./ContactBand.module.css";

/**
 * #12 Bande « passez à l'action » (réf. itsasidejob.com « want to hear how we can help? » : grande carte
 * arrondie, photo en fond, titre énorme centré), puis Google Play et App Store « À venir » (data/app.json).
 * Les liens Acheter / Vendre / Livrer vivent dans le pied de page (colonne Commencer), pas ici (SAGA, 22 déc.).
 * Photo, voile et couleur du texte : data/images/take-action.json ; sans photo, matière mesh Lagon.
 * Au scroll, la carte grandit légèrement en entrant (scrub) ; le titre monte ligne par ligne.
 * Mouvement réduit : immobile.
 */
export function ContactBand({ content }: { content: LandingContent["contact"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          q("[data-contact-card]"),
          { scale: 0.92 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 25%", scrub: 0.6 } },
        );
        const split = SplitText.create(q("[data-contact-title]"), { type: "lines", mask: "lines" });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 65%", once: true },
          onComplete: () => split.revert(),
        });
        tl.from(split.lines, { yPercent: 110, duration: 1, ease: EASE.out, stagger: 0.08 }).from(
          q("[data-contact-after] > *"),
          { y: 16, autoAlpha: 0, duration: 0.7, ease: EASE.out, stagger: 0.08 },
          0.35,
        );
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const vars = {
    "--ta-text": TAKE_ACTION.textColor,
    "--ta-veil": TAKE_ACTION.veilColor,
    "--ta-veil-opacity": TAKE_ACTION.veilOpacity,
  } as CSSProperties;

  return (
    <section ref={root} id="commencer" className={styles.contact} aria-labelledby="commencer-title" data-theme="dark">
      <div className={styles.card} data-contact-card data-photo={TAKE_ACTION.image ? "" : undefined} style={vars}>
        {TAKE_ACTION.image && (
          <>
            <Image src={TAKE_ACTION.image} alt={TAKE_ACTION.alt} fill sizes="100vw" className={styles.photo} />
            <div className={styles.veil} aria-hidden="true" />
          </>
        )}

        <h2 id="commencer-title" className={styles.title} data-contact-title>
          {content.title.map((line) => (
            <span key={line} className={styles.line}>
              {line}
            </span>
          ))}
        </h2>

        <div className={styles.after} data-contact-after>
          <StoreButtons googlePlay={content.googlePlay} appStore={content.appStore} soon={content.soon} label={content.storesLabel} />
        </div>
      </div>
    </section>
  );
}
