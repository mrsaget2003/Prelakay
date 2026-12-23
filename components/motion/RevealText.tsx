"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { DUR, EASE, STAGGER } from "@/lib/motion";

type SplitKind = "chars" | "words" | "lines";

type Props = {
  as?: ElementType;
  split?: SplitKind;
  trigger?: "mount" | "scroll";
  delay?: number;
  stagger?: number;
  /** Début ScrollTrigger (trigger="scroll"). */
  start?: string;
  className?: string;
  id?: string;
  children: ReactNode;
};

const DEFAULT_STAGGER: Record<SplitKind, number> = {
  chars: STAGGER.letters,
  words: 0.06,
  lines: STAGGER.lines,
};

/**
 * Révélation de texte masquée (SplitText `mask`, yPercent 110 → 0).
 * Le découpage est annulé à la fin (`revert`) : texte natif pour les lecteurs d'écran et le SEO.
 * Reduced-motion : texte affiché tel quel, sans découpage.
 */
export function RevealText({
  as: Tag = "p",
  split = "lines",
  trigger = "scroll",
  delay = 0,
  stagger,
  start = "top 80%",
  className,
  id,
  children,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const type = split === "lines" ? "lines" : split === "words" ? "words,lines" : "chars,words";
        const instance = SplitText.create(el, {
          type,
          mask: split,
          linesClass: "split-line",
          wordsClass: "split-word",
          charsClass: "split-char",
        });
        instance.masks.forEach((m) => m.classList.add("split-mask"));
        gsap.set(el, { visibility: "visible" });

        const targets = split === "lines" ? instance.lines : split === "words" ? instance.words : instance.chars;
        gsap.from(targets, {
          yPercent: 110,
          duration: DUR.lg,
          ease: EASE.out,
          delay,
          stagger: stagger ?? DEFAULT_STAGGER[split],
          scrollTrigger: trigger === "scroll" ? { trigger: el, start, once: true } : undefined,
          onComplete: () => instance.revert(),
        });
        return () => instance.revert();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { visibility: "visible" });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} id={id} data-reveal-text="">
      {children}
    </Tag>
  );
}
