"use client";

import { useRef } from "react";
import { MediaSlot } from "@/components/media/MediaSlot";
import { PillCTA } from "@/components/marketing/shared/PillCTA";
import { SectionLabel } from "@/components/marketing/shared/SectionLabel";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import type { LandingContent } from "@/content/landing.fr";
import styles from "./About.module.css";

/**
 * #3 À propos (réf. itsasidejob.com « working with you » + phrase de Motive).
 * Section sombre qui remonte par-dessus le hero collé.
 * - Phrase d'intro : les mots passent du gris au blanc au fil du scroll (Motive), sans masque.
 * - Label de section, puis deux colonnes : photo collante qui se redresse (perspective → 0),
 *   et trois blocs qui entrent l'un après l'autre, puis le bouton.
 * - Téléphone : une colonne, photo non collante, sans inclinaison. Mouvement réduit : tout est affiché.
 */
export function About({ content }: { content: LandingContent["content"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", desktop: "(prefers-reduced-motion: no-preference) and (min-width: 768px)" },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) return;

          // Phrase : chaque mot s'allume au passage (scrub), le découpage reste (aucun saut d'espacement).
          const intro = q("[data-about-intro]")[0] as HTMLElement;
          const split = SplitText.create(intro, { type: "words", wordsClass: styles.word });
          gsap.fromTo(
            split.words,
            { opacity: 0.2 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: intro, start: "top 85%", end: "bottom 40%", scrub: 0.4 },
            },
          );

          // Blocs : titre puis texte, à l'arrivée de chacun.
          q("[data-about-block]").forEach((block) => {
            gsap
              .timeline({ scrollTrigger: { trigger: block, start: "top 82%", once: true }, defaults: { ease: EASE.out } })
              .from(block.querySelector("h3"), { y: 20, autoAlpha: 0, duration: 0.7 })
              .from(block.querySelector("p"), { y: 20, autoAlpha: 0, duration: 0.7 }, 0.1);
          });
          gsap.from(q("[data-about-cta]"), {
            y: 16,
            autoAlpha: 0,
            duration: 0.6,
            ease: EASE.out,
            scrollTrigger: { trigger: q("[data-about-cta]")[0], start: "top 90%", once: true },
          });

          // Photo collante : légère perspective qui se redresse pendant que la colonne de droite défile.
          if (desktop) {
            gsap.fromTo(
              q("[data-about-tilt]"),
              { rotateY: 8, rotateX: 4 },
              {
                rotateY: 0,
                rotateX: 0,
                ease: "none",
                scrollTrigger: { trigger: q("[data-about-cols]")[0], start: "top 80%", end: "bottom 60%", scrub: 0.6 },
              },
            );
          }
          return () => split.revert();
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="a-propos" className={styles.about} data-theme="dark" aria-labelledby="a-propos-title">
      <p className={styles.intro} data-about-intro>
        {content.intro}
      </p>

      <div className={styles.labelRow}>
        <SectionLabel left={content.label.left} right={content.label.right} theme="dark" id="a-propos-title" />
      </div>

      <div className={styles.cols} data-about-cols>
        <div className={styles.mediaCol}>
          <div className={styles.sticky}>
            <div className={styles.tilt} data-about-tilt>
              <MediaSlot slot="content-sticky" className={styles.media} sizes="(max-width: 767px) 100vw, 25vw" />
            </div>
          </div>
        </div>

        <div className={styles.blocks}>
          {content.blocks.map((block) => (
            <article key={block.title} className={styles.block} data-about-block>
              <h3 className={styles.blockTitle}>{block.title}</h3>
              <p className={styles.blockBody}>{block.body}</p>
            </article>
          ))}
          <div data-about-cta>
            <PillCTA href={content.cta.href}>{content.cta.label}</PillCTA>
          </div>
        </div>
      </div>
    </section>
  );
}
