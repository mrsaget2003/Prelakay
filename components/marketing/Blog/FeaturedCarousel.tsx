"use client";

import { useRef, useState } from "react";
import type { BlogCardData } from "@/lib/blog";
import { Icon } from "@/components/ui/Icon";
import { BlogCard } from "./BlogCard";
import styles from "./FeaturedCarousel.module.css";

type Props = {
  posts: BlogCardData[];
  labels: { read: string; draft: string; views: { one: string; other: string }; lang: string };
  pinnedLabel: string;
  title: string;
  nav: { prev: string; next: string };
};

/**
 * Articles épinglés de /blog, quand il y en a plusieurs : un par vue, défilement natif aimanté (doigt,
 * pavé tactile, clavier) et flèches. Rien ne défile tout seul : on a le temps de lire.
 */
export function FeaturedCarousel({ posts, labels, pinnedLabel, title, nav }: Props) {
  const track = useRef<HTMLUListElement>(null);
  /** Article visé pendant le glissement : deux appuis rapides sur une flèche avancent bien de deux. */
  const aim = useRef<number | null>(null);
  const [current, setCurrent] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const i = Math.round((el.scrollLeft / el.scrollWidth) * posts.length);
    if (i === aim.current) aim.current = null;
    setCurrent(i);
  };

  const go = (step: 1 | -1) => {
    const i = (aim.current ?? current) + step;
    const slide = track.current?.children[i] as HTMLElement | undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!slide) return;
    aim.current = i;
    track.current?.scrollTo({ left: slide.offsetLeft, behavior: still ? "auto" : "smooth" });
  };

  return (
    <section className={styles.carousel} aria-roledescription="carousel" aria-label={title}>
      <ul ref={track} className={styles.track} onScroll={onScroll} onPointerDown={() => (aim.current = null)}>
        {posts.map((post, i) => (
          <li key={post.slug} className={styles.slide}>
            <BlogCard
              post={post}
              labels={labels}
              heading="h2"
              variant="feature"
              pinnedLabel={pinnedLabel}
              sizes="(max-width: 1023px) 100vw, 62vw"
              preload={i === 0}
            />
          </li>
        ))}
      </ul>
      <div className={styles.controls}>
        <div className={styles.dots} aria-hidden="true">
          {posts.map((post, i) => (
            <span key={post.slug} className={styles.dot} data-on={i === current || undefined} />
          ))}
        </div>
        <span className="sr-only" aria-live="polite">
          {current + 1} / {posts.length} : {posts[current]?.title}
        </span>
        {/* aria-disabled plutôt que disabled : le focus clavier reste sur la flèche en bout de course. */}
        <button type="button" className={styles.arrow} aria-label={nav.prev} aria-disabled={current === 0} onClick={() => go(-1)}>
          <Icon name="arrowLeft" />
        </button>
        <button type="button" className={styles.arrow} aria-label={nav.next} aria-disabled={current === posts.length - 1} onClick={() => go(1)}>
          <Icon name="arrowRight" />
        </button>
      </div>
    </section>
  );
}
