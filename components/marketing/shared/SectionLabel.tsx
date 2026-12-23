"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import styles from "./SectionLabel.module.css";

type Props = {
  /** Libellé de gauche : c'est le titre (h2) de la section, écrit petit comme sur la référence. */
  left: string;
  /** Libellé de droite : index de la section (« à propos », « services »…). */
  right: string;
  theme?: "light" | "dark";
  id?: string;
};

/**
 * Label de section (réf. itsasidejob.com) : ■ titre à gauche, index à droite.
 * Entrée : le carré grandit (back.out), puis les lettres montent dans leur masque.
 * Mouvement réduit : affiché tel quel.
 */
export function SectionLabel({ left, right, theme = "light", id }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const texts = el.querySelectorAll<HTMLElement>("[data-label-text]");
        // words + chars : les lettres restent groupées par mot, la ligne ne se coupe jamais au milieu
        // d'un mot (« comment ça marc / he » à 390 px, audit du 22 déc.).
        const split = SplitText.create(texts, { type: "words,chars", mask: "chars" });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onComplete: () => split.revert(),
        });
        tl.from(el.querySelector("[data-label-square]"), { scale: 0, duration: 0.3, ease: "back.out(2)" }).from(
          split.chars,
          { yPercent: 110, duration: 0.6, ease: EASE.out, stagger: 0.02 },
          0.1,
        );
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={styles.label} data-theme-label={theme}>
      <h2 className={styles.left} id={id}>
        <span className={styles.square} data-label-square aria-hidden="true" />
        <span data-label-text>{left}</span>
      </h2>
      <p className={styles.right} data-label-text>
        {right}
      </p>
    </div>
  );
}
