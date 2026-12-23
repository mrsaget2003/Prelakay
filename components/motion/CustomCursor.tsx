"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useCanHover, useReducedMotion } from "@/lib/hooks";
import styles from "./CustomCursor.module.css";

export type CursorContext = "default" | "link" | "view" | "pause" | "drag";

const CONTEXTS: CursorContext[] = ["link", "view", "pause", "drag"];

/**
 * Curseur custom global, piloté par `data-cursor="link|view|pause|drag"`.
 * Point 8 px noir, inversé en blanc dans une section `data-theme="dark"`.
 * Le curseur natif reste visible, sauf sur les zones view/pause/drag (globals.css).
 * Absent sur tactile et en reduced-motion.
 */
export function CustomCursor({ labels }: { labels: { view: string; drag: string } }) {
  const canHover = useCanHover();
  const reduce = useReducedMotion();
  const enabled = canHover && !reduce;

  const rootRef = useRef<HTMLDivElement>(null);
  const [ctx, setCtx] = useState<CursorContext>("default");
  const [dark, setDark] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled || !rootRef.current) return;
    const root = rootRef.current;
    const html = document.documentElement;
    html.classList.add("has-cursor");

    const xTo = gsap.quickTo(root, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(root, "y", { duration: 0.35, ease: "power3.out" });
    let first = true;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (first) {
        gsap.set(root, { x: e.clientX, y: e.clientY });
        first = false;
      }
      xTo(e.clientX);
      yTo(e.clientY);
      setVisible(true);

      const target = e.target instanceof Element ? e.target : null;
      const zone = target?.closest<HTMLElement>("[data-cursor]");
      const value = zone?.dataset.cursor as CursorContext | undefined;
      let next: CursorContext = value && CONTEXTS.includes(value) ? value : "default";
      // Liens et boutons sans contexte explicite : état « link ».
      if (next === "default" && target?.closest("a[href], button:not(:disabled), [role='button']")) next = "link";
      setCtx(next);
      setDark(Boolean(target?.closest("[data-theme='dark']")));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      html.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      className={styles.cursor}
      data-ctx={ctx}
      data-dark={dark || undefined}
      data-visible={visible || undefined}
      aria-hidden="true"
    >
      <span className={styles.dot} />
      <span className={styles.view}>{labels.view}</span>
      <span className={styles.pause}>
        <i />
        <i />
      </span>
      <span className={styles.drag}>{labels.drag}</span>
    </div>
  );
}
