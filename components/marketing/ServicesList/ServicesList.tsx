"use client";

import { useRef } from "react";
import { MediaSlot } from "@/components/media/MediaSlot";
import { SectionLabel } from "@/components/marketing/shared/SectionLabel";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { play } from "@/lib/sound";
import type { LandingContent } from "@/content/landing.fr";
import styles from "./ServicesList.module.css";

/** Course de scroll par mot pendant l'épinglage (en hauteur d'écran). */
const PER_WORD = 0.6;

/**
 * #4 Liste « services » avec images au curseur (réf. itsasidejob.com « how may we help? »).
 * Un seul mot actif à la fois : il passe en Lagon, deux photos s'ouvrent de part et d'autre.
 * - Scroll : la scène est épinglée, la progression choisit le mot ; la liste monte pour garder
 *   le mot actif vers le centre.
 * - Souris : survoler un mot le rend actif (prend le pas sur le scroll) ; les photos suivent un peu
 *   le pointeur. En quittant la liste, on revient au mot du scroll.
 * - Son : un petit « press » à chaque mot changé par le scroll (pas au survol).
 * - Téléphone : une seule photo, à droite. Mouvement réduit : pas d'épinglage, le mot au centre de
 *   l'écran s'active, photos sans animation.
 */
export function ServicesList({ content }: { content: LandingContent["services"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const items = q("[data-svc-item]") as HTMLElement[];
      const stage = q("[data-svc-stage]")[0] as HTMLElement;
      const list = q("[data-svc-list]")[0] as HTMLElement;
      const n = items.length;

      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)", fine: "(hover: hover) and (pointer: fine)" },
        (ctx) => {
          const { reduce, fine } = ctx.conditions as { reduce: boolean; fine: boolean };
          let current = -1;
          let scrollIndex = 0;
          let hovering = false;

          const imgs = (i: number) => Array.from(items[i].querySelectorAll<HTMLElement>("[data-svc-img]"));

          // `fromScroll` : le changement vient du défilement → petit son « press » (demande de SAGA, 22 déc.).
          // Jamais au survol, ni à la première activation.
          const activate = (i: number, fromScroll = false) => {
            if (i === current) return;
            if (fromScroll && current >= 0) play("press");
            if (current >= 0) {
              items[current].removeAttribute("data-active");
              if (reduce) gsap.set(imgs(current), { autoAlpha: 0 });
              else gsap.to(imgs(current), { scale: 0.8, rotateX: 25, autoAlpha: 0, duration: 0.35, ease: "power2.in", overwrite: "auto" });
            }
            current = i;
            items[i].setAttribute("data-active", "");
            const [a, b] = imgs(i);
            if (reduce) {
              gsap.set([a, b], { autoAlpha: 1, scale: 1, rotateX: 0 });
              return;
            }
            const enter = (img: HTMLElement | undefined, side: 1 | -1, delay: number) =>
              img &&
              gsap.fromTo(
                img,
                { scale: 0.5, rotateY: 70 * side, rotateX: 0, rotation: 0, autoAlpha: 0 },
                { scale: 1, rotateY: 22 * side, rotation: -7 * side, autoAlpha: 1, duration: 0.6, delay, ease: EASE.out, overwrite: "auto" },
              );
            enter(a, 1, 0);
            enter(b, -1, 0.05);
          };

          if (reduce) {
            // Le mot qui passe au centre de l'écran s'active, sans épinglage.
            items.forEach((item, i) =>
              ScrollTrigger.create({ trigger: item, start: "top 55%", end: "bottom 45%", onToggle: (self) => self.isActive && activate(i, true) }),
            );
            activate(0);
            return;
          }

          // Décalage vertical de la liste pour que le mot i soit au centre de la scène.
          const offsetFor = (i: number) => {
            const item = items[i];
            return stage.clientHeight / 2 - (item.offsetTop + item.offsetHeight / 2);
          };

          gsap.fromTo(
            list,
            { y: () => offsetFor(0) },
            {
              y: () => offsetFor(n - 1),
              ease: "none",
              scrollTrigger: {
                trigger: stage,
                start: "top top",
                end: () => `+=${n * PER_WORD * window.innerHeight}`,
                pin: true,
                scrub: 0.6,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  scrollIndex = Math.min(n - 1, Math.floor(self.progress * n));
                  if (!hovering) activate(scrollIndex, true);
                },
              },
            },
          );
          activate(0);

          if (!fine) return;

          // Survol : le mot survolé prend la main ; les photos suivent un peu le pointeur.
          const followers = items.map((item) =>
            Array.from(item.querySelectorAll<HTMLElement>("[data-svc-follow]")).map((f) => ({
              x: gsap.quickTo(f, "x", { duration: 0.6, ease: "power3.out" }),
              y: gsap.quickTo(f, "y", { duration: 0.6, ease: "power3.out" }),
            })),
          );
          const onEnter = (i: number) => () => {
            hovering = true;
            activate(i);
          };
          const enters = items.map((item, i) => {
            const fn = onEnter(i);
            item.addEventListener("pointerenter", fn);
            return fn;
          });
          const onLeave = () => {
            hovering = false;
            activate(scrollIndex);
          };
          const onMove = (e: PointerEvent) => {
            if (current < 0) return;
            const r = stage.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            followers[current].forEach((f) => {
              f.x(nx * 20);
              f.y(ny * 20);
            });
          };
          list.addEventListener("pointerleave", onLeave);
          stage.addEventListener("pointermove", onMove);
          return () => {
            items.forEach((item, i) => item.removeEventListener("pointerenter", enters[i]));
            list.removeEventListener("pointerleave", onLeave);
            stage.removeEventListener("pointermove", onMove);
          };
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="services" className={styles.services} aria-labelledby="services-title">
      <div className={styles.labelRow}>
        <SectionLabel left={content.label.left} right={content.label.right} id="services-title" />
      </div>

      <div className={styles.stage} data-svc-stage>
        <ul className={styles.list} data-svc-list>
          {content.words.map((word) => (
            <li key={word.slug} className={styles.item} data-svc-item>
              <span className={styles.word}>{word.label}</span>
              <span className={`${styles.follow} ${styles.left}`} data-svc-follow aria-hidden="true">
                <span className={styles.img} data-svc-img>
                  <MediaSlot slot={`service-${word.slug}-a`} quiet sizes="10vw" className={styles.media} />
                </span>
              </span>
              <span className={`${styles.follow} ${styles.right}`} data-svc-follow aria-hidden="true">
                <span className={styles.img} data-svc-img>
                  <MediaSlot slot={`service-${word.slug}-b`} quiet sizes="(max-width: 767px) 26vw, 10vw" className={styles.media} />
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
