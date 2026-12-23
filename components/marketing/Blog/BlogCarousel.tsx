"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Draggable, gsap, SplitText, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { play } from "@/lib/sound";
import type { BlogCardData } from "@/lib/blog";
import type { LandingContent } from "@/content/landing.fr";
import { BlogCard } from "./BlogCard";
import { Icon } from "@/components/ui/Icon";
import styles from "./BlogCarousel.module.css";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Metrics = { step: number; maxIndex: number; visible: number };

/**
 * #10 Carrousel du journal (réf. motiveone.com « Our Locations », Sprint 4) : titre, rangée de contrôle
 * (« Derniers articles » ; ← → ; « Tous les articles ↗ »), piste de cartes qui déborde jusqu'au bord droit
 * (4 cartes et le début d'une 5e à 1280 px, 1,15 sur mobile).
 * - Flèches : une carte à la fois (0,6 s, power3.inOut), grisées en début et en fin de piste.
 * - Glisser (souris et doigt) : la piste suit, puis s'accroche à la carte la plus proche (0,5 s).
 * - Clavier : ← → quand la piste a le focus ; une carte atteinte au Tab est ramenée dans la vue.
 * - Jamais de carte coupée à gauche après un déplacement.
 * Rendu seulement s'il existe au moins un article (lib/blog.ts : aucun faux article publié).
 */
export function BlogCarousel({ posts, content, lang }: { posts: BlogCardData[]; content: LandingContent["blog"]; lang: string }) {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<Draggable | null>(null);
  const metrics = useRef<Metrics>({ step: 1, maxIndex: 0, visible: 1 });
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  const goTo = (target: number, duration = 0.6) => {
    const el = track.current;
    if (!el) return;
    const { step, maxIndex: max } = metrics.current;
    const i = Math.max(0, Math.min(max, target));
    indexRef.current = i;
    setIndex(i);
    gsap.to(el, {
      x: -i * step,
      duration: reduced() ? 0 : duration,
      ease: EASE.inOut,
      overwrite: true,
      onComplete: () => drag.current?.update(),
    });
  };

  // Mesures (largeur d'une carte + écart, nombre de pas possibles), au montage et à chaque redimension.
  useEffect(() => {
    const vp = viewport.current;
    const el = track.current;
    if (!vp || !el) return;
    const measure = () => {
      const first = el.firstElementChild as HTMLElement | null;
      if (!first) return;
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      const step = first.offsetWidth + gap;
      const overflow = el.scrollWidth - vp.clientWidth;
      const max = overflow > 1 ? Math.ceil((overflow - 1) / step) : 0;
      metrics.current = { step, maxIndex: max, visible: Math.max(1, Math.floor((vp.clientWidth + gap) / step)) };
      setMaxIndex(max);
      const i = Math.min(indexRef.current, max);
      indexRef.current = i;
      setIndex(i);
      gsap.set(el, { x: -i * step });
      drag.current?.applyBounds({ minX: -max * step, maxX: 0 });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    return () => ro.disconnect();
  }, []);

  // Glisser : la piste suit le pointeur, puis s'accroche à la carte la plus proche.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const [d] = Draggable.create(el, {
      type: "x",
      edgeResistance: 0.85,
      bounds: { minX: -metrics.current.maxIndex * metrics.current.step, maxX: 0 },
      allowNativeTouchScrolling: true,
      zIndexBoost: false,
      onPress() {
        gsap.killTweensOf(el);
      },
      onDragEnd() {
        goTo(Math.round(-this.x / metrics.current.step), 0.5);
      },
    });
    drag.current = d;
    return () => {
      d.kill();
      drag.current = null;
      gsap.killTweensOf(el);
    };
    // goTo ne lit que des refs : le Draggable est créé une seule fois.
  }, []);

  // Entrée de section : titre par lignes, puis cartes en cascade depuis la droite.
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(el);
        const split = SplitText.create(q("[data-blog-title]"), { type: "lines", mask: "lines" });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 75%", once: true },
          onComplete: () => split.revert(),
        });
        tl.from(split.lines, { yPercent: 110, duration: 1, ease: EASE.out, stagger: 0.08 })
          .from(q("[data-blog-controls]"), { autoAlpha: 0, y: 12, duration: 0.6, ease: EASE.out }, 0.3)
          .from(q("[data-blog-card]"), { x: 40, autoAlpha: 0, duration: 0.8, ease: EASE.out, stagger: 0.06 }, 0.35);
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const step = (dir: -1 | 1) => {
    play("click");
    goTo(indexRef.current + dir);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    goTo(indexRef.current + (e.key === "ArrowLeft" ? -1 : 1));
  };

  // Une carte atteinte au clavier (Tab) revient dans la partie visible.
  const onCardFocus = (i: number) => {
    const { visible } = metrics.current;
    const cur = indexRef.current;
    if (i < cur) goTo(i);
    else if (i > cur + visible - 1) goTo(i - visible + 1);
  };

  const labels = { read: content.read, draft: content.draft, views: content.views, lang };

  return (
    <section ref={root} id="journal" className={styles.blog} aria-labelledby="journal-title">
      <h2 id="journal-title" className={styles.title} data-blog-title>
        {content.title}
      </h2>

      <div className={styles.controls} data-blog-controls>
        <p className={styles.latest}>
          <Icon name="newspaper" />
          {content.latest}
        </p>
        <div className={styles.buttons}>
          <button type="button" className={styles.arrow} onClick={() => step(-1)} disabled={index === 0} aria-label={content.prev}>
            <Icon name="arrowLeft" />
          </button>
          <button type="button" className={styles.arrow} onClick={() => step(1)} disabled={index >= maxIndex} aria-label={content.next}>
            <Icon name="arrowRight" />
          </button>
          <Link href={content.base} className={`${styles.all} micro`}>
            {content.all} ↗
          </Link>
        </div>
      </div>

      <div
        ref={viewport}
        className={styles.viewport}
        role="region"
        aria-roledescription="carrousel"
        aria-label={content.latest}
        tabIndex={0}
        onKeyDown={onKeyDown}
        data-cursor="drag"
      >
        <ul ref={track} className={styles.track}>
          {posts.map((post, i) => (
            <li key={post.slug} className={styles.slide} data-blog-card onFocus={() => onCardFocus(i)}>
              <BlogCard post={post} labels={labels} />
            </li>
          ))}
        </ul>
      </div>

      <Link href={content.base} className={`${styles.allMobile} micro`}>
        {content.all} ↗
      </Link>
    </section>
  );
}
