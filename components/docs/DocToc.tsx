"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import { Icon } from "@/components/ui/Icon";
import type { TocItem } from "@/lib/toc";
import styles from "./Doc.module.css";

/** Bas de la barre de navigation fixe (+ marge) : les titres s'arrêtent juste dessous. */
const navOffset = () => (document.querySelector<HTMLElement>("[data-nav-bar]")?.getBoundingClientRect().bottom ?? 80) + 32;

/**
 * Sommaire collant (réf. Build Australia, planche 08) : la section en cours passe à l'encre pleine et
 * une barre Lagon de 2 px glisse d'une entrée à l'autre (0,35 s). Section en cours = dernier titre qui
 * a franchi 30 % de la hauteur de l'écran (ou le bas de la barre, si elle descend plus bas). Clic : défilement doux (Lenis) jusqu'au titre, l'adresse
 * prend l'ancre sans saut. Sur mobile et tablette : bouton « Sommaire » collant qui déplie la liste.
 */
export function DocToc({ items, label }: { items: TocItem[]; label: string }) {
  const { scrollTo } = useSmoothScroll();
  const list = useRef<HTMLUListElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState({ y: 0, h: 0 });

  // Scrollspy.
  useEffect(() => {
    if (!items.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      // 30 % de l'écran, mais jamais au-dessus du bas de la barre (sinon le titre visé par un clic ne compte pas).
      const line = Math.max(window.innerHeight * 0.3, navOffset() + 24);
      let current = items[0].id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) current = it.id;
      }
      // Bas de page atteint : la dernière section est la section en cours.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = items[items.length - 1].id;
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  // Barre qui glisse sous l'entrée active, remesurée quand la liste change de taille (polices chargées,
  // largeur de colonne) : sinon elle restait décalée quand un titre passait sur deux lignes.
  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const measure = () => {
      const li = ul.querySelector<HTMLElement>(`[data-toc-id="${CSS.escape(active)}"]`);
      if (!li) return;
      setBar({ y: li.offsetTop, h: li.offsetHeight });
      // Sommaire qui défile (colonne trop haute) : l'entrée en cours reste visible.
      const box = scroller.current;
      if (box && box.scrollHeight > box.clientHeight) {
        const top = li.offsetTop;
        const bottom = top + li.offsetHeight;
        if (top < box.scrollTop) box.scrollTop = top;
        else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight;
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ul);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [active, open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    setOpen(false);
    scrollTo(el, { offset: -navOffset(), duration: 1 });
    history.replaceState(null, "", `#${id}`);
  };

  if (!items.length) return null;
  const current = items.find((i) => i.id === active)?.text ?? items[0].text;

  return (
    <nav className={styles.toc} aria-label={label} data-open={open || undefined}>
      <button type="button" className={styles.tocToggle} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <Icon name="list" />
        <span className={styles.tocToggleLabel}>{label}</span>
        <span className={styles.tocCurrent}>{current}</span>
        <Icon name="chevronDown" className={styles.tocChevron} />
      </button>
      <p className={`${styles.tocTitle} micro`}>{label}</p>
      <div ref={scroller} className={styles.tocScroll}>
        <div className={styles.tocTrack}>
          <span className={styles.tocBar} style={{ transform: `translateY(${bar.y}px)`, height: bar.h }} aria-hidden="true" />
          <ul ref={list} className={`${styles.tocList} hl-group`}>
            {items.map((it) => (
              <li key={it.id} data-toc-id={it.id}>
                <a
                  href={`#${it.id}`}
                  className={`${styles.tocLink} hl`}
                  aria-current={it.id === active ? "location" : undefined}
                  onClick={(e) => go(e, it.id)}
                >
                  {it.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
