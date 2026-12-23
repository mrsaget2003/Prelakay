"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Linkify } from "@/components/ui/Linkify";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { play } from "@/lib/sound";
import type { Faq as FaqData } from "@/lib/faq";
import styles from "./Faq.module.css";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * #6 FAQ (réf. itsasidejob.com, relevée le 22 déc. 2026) : ■ titre et photo collante à gauche, questions
 * à droite, un carré Lagon au bout de chaque rangée.
 * - Survol (souris) : fond neutre sur la rangée, texte décalé, le carré devient un rond plus petit.
 * - Clic : la réponse se déplie (hauteur animée), une seule ouverte à la fois ; ouvrir une question
 *   referme la précédente, les deux mouvements se chevauchent.
 * - Clavier : flèches haut/bas, Début/Fin entre les questions ; Entrée ou Espace ouvre.
 * - Entrée de section : rangées en cascade, filets qui se dessinent. Mouvement réduit : rien ne s'anime.
 * Contenu : data/faq/landing-faq*.json (une langue par fichier, lib/faq.ts).
 */
export function Faq({ faq }: { faq: FaqData }) {
  const FAQ_TITLE = faq.title;
  const FAQ_ITEMS = faq.items;
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const prev = useRef<number | null>(null);

  // Entrée de section, une fois.
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(el);
        const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-faq-list]")[0], start: "top 80%", once: true } });
        tl.from(q("[data-faq-rule]"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.9, ease: EASE.inOut, stagger: 0.05 }).from(
          q("[data-faq-q]"),
          { y: 24, autoAlpha: 0, duration: 0.7, ease: EASE.out, stagger: 0.05 },
          0.1,
        );
        gsap.from(q("[data-faq-photo]"), {
          y: 40,
          rotate: -4,
          autoAlpha: 0,
          duration: 1,
          ease: EASE.out,
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Ouverture / fermeture : la réponse qui se ferme et celle qui s'ouvre bougent en même temps.
  useGSAP(
    () => {
      const el = root.current;
      const before = prev.current;
      prev.current = open;
      if (!el || before === open || reduced()) return;
      const panels = el.querySelectorAll<HTMLElement>("[data-faq-panel]");

      if (before !== null && panels[before]) {
        const p = panels[before];
        gsap.fromTo(
          p,
          { height: p.scrollHeight, visibility: "visible" },
          { height: 0, duration: 0.45, ease: EASE.inOut, clearProps: "height,visibility", overwrite: true },
        );
      }
      if (open !== null && panels[open]) {
        const p = panels[open];
        gsap.fromTo(p, { height: 0 }, { height: "auto", duration: 0.45, ease: EASE.inOut, clearProps: "height", overwrite: true });
        gsap.fromTo(p.firstElementChild, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.4, delay: 0.1, ease: EASE.out });
      }
    },
    { dependencies: [open], scope: root },
  );

  const toggle = (i: number) => {
    play("click");
    setOpen((cur) => (cur === i ? null : i));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const buttons = root.current?.querySelectorAll<HTMLButtonElement>("[data-faq-btn]");
    if (!buttons?.length) return;
    const last = buttons.length - 1;
    const to = { ArrowDown: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    buttons[to].focus();
  };

  if (FAQ_ITEMS.length === 0) return null;

  return (
    <section ref={root} id="faq" className={styles.faq} aria-labelledby="faq-title">
      <div className={styles.topRule} data-faq-rule aria-hidden="true" />

      <div className={styles.grid}>
        <div className={styles.aside}>
          <h2 id="faq-title" className={styles.title}>
            <span className={styles.square} aria-hidden="true" />
            {FAQ_TITLE}
          </h2>
          <div className={styles.photoWrap}>
            <div className={styles.photo} data-faq-photo>
              <MediaSlot slot="faq-photo" quiet sizes="(max-width: 767px) 80vw, 26vw" />
            </div>
          </div>
        </div>

        <ul className={styles.list} data-faq-list>
          {FAQ_ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <li key={it.id} id={`faq-${it.id}`} className={styles.row} data-open={isOpen || undefined}>
                <h3 className={styles.qWrap} data-faq-q>
                  <button
                    type="button"
                    className={styles.q}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${it.id}-r`}
                    id={`faq-${it.id}-q`}
                    onClick={() => toggle(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    data-faq-btn
                  >
                    <span className={styles.qText}>{it.q}</span>
                    <span className={styles.dot} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`faq-${it.id}-r`}
                  role="region"
                  aria-labelledby={`faq-${it.id}-q`}
                  className={styles.panel}
                  data-faq-panel
                >
                  <p className={styles.answer}>
                    <Linkify text={it.r} className={styles.answerLink} />
                  </p>
                </div>
                <div className={styles.rule} data-faq-rule aria-hidden="true" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
