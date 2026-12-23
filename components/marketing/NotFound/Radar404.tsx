"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import styles from "./NotFound.module.css";

type Seg = { ring: number; a0: number; a1: number; mx: number; my: number };
type Wave = { x: number; y: number; t0: number; strong: boolean };

const WAVE_EVERY = 2.6;
const WAVE_DUR = 1.8;
const ENTRY = 1.4;

/**
 * #9 404 « radar de recherche » (réf. iyO, Sprint 5) : des dizaines de cercles concentriques très fins ;
 * les morceaux d'arcs qui tombent dans un « 404 » dessiné hors écran sont tracés plus épais et plus clairs.
 * Au centre, le point Lagon « vous êtes ici ». Une onde part du centre toutes les 2,6 s et fait scintiller
 * le « 404 » à son passage ; le curseur épaissit les arcs proches et incline légèrement le dessin ; un tap
 * lance une onde depuis le doigt ; un clic sur le point central lance une onde forte et donne le focus
 * à la recherche. Mouvement réduit : dessin immobile. Appareil modeste : 24 cercles, sans inclinaison.
 */
export function Radar404({ searchId }: { searchId: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current;
    const cv = canvas.current;
    const tl = tilt.current;
    const ctx = cv?.getContext("2d");
    if (!box || !cv || !tl || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const light = (nav.deviceMemory ?? 8) <= 2 || (navigator.hardwareConcurrency ?? 8) <= 4;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const RINGS = light ? 24 : 34;

    const css = getComputedStyle(document.documentElement);
    const col = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
    const C = {
      ring: col("--color-neutral-700", "#575b5c"),
      arc: col("--color-neutral-300", "#d8dada"),
      hot: col("--color-lagon-300", "#80e6f0"),
      dot: col("--color-lagon-500", "#0e6b74"),
    };

    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let gap = 0;
    let segs: Seg[] = [];
    const waves: Wave[] = [];
    const pointer = { x: -9999, y: -9999 };
    const start = performance.now();
    let lastAuto = 0;
    let raf = 0;

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.clientWidth;
      h = box.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2;
      cy = h / 2;
      gap = Math.max(w, h * 1.6) / 2 / RINGS;

      // Masque « 404 » hors écran, puis segments d'arcs qui tombent dedans.
      const m = document.createElement("canvas");
      m.width = Math.round(w);
      m.height = Math.round(h);
      const mc = m.getContext("2d", { willReadFrequently: true });
      if (!mc) return;
      const size = Math.min(h * 0.78, w * 0.36);
      const family = getComputedStyle(document.body).fontFamily || "sans-serif";
      mc.font = `800 ${size}px ${family}`;
      mc.textAlign = "center";
      mc.textBaseline = "middle";
      mc.fillStyle = "#000";
      mc.fillText("404", cx, cy + size * 0.04);
      const data = mc.getImageData(0, 0, m.width, m.height).data;
      const inside = (x: number, y: number) => {
        const xi = x | 0;
        const yi = y | 0;
        if (xi < 0 || yi < 0 || xi >= m.width || yi >= m.height) return false;
        return data[(yi * m.width + xi) * 4 + 3] > 128;
      };
      segs = [];
      for (let i = 1; i <= RINGS; i++) {
        const r = i * gap;
        const step = Math.min(0.05, 2 / r);
        let a0: number | null = null;
        for (let a = 0; a <= Math.PI * 2 + step; a += step) {
          const on = a <= Math.PI * 2 && inside(cx + r * Math.cos(a), cy + r * Math.sin(a));
          if (on && a0 === null) a0 = a;
          if (!on && a0 !== null) {
            const mid = (a0 + a) / 2;
            segs.push({ ring: i, a0, a1: a - step, mx: cx + r * Math.cos(mid), my: cy + r * Math.sin(mid) });
            a0 = null;
          }
        }
      }
    };

    const draw = (now: number) => {
      const t = reduce ? 99 : (now - start) / 1000;
      ctx.clearRect(0, 0, w, h);
      const maxR = RINGS * gap;

      // Ondes actives (rayon courant).
      const live = waves.filter((wv) => (now - wv.t0) / 1000 < WAVE_DUR);
      waves.length = 0;
      waves.push(...live);
      const fronts = live.map((wv) => {
        const p = (now - wv.t0) / 1000 / WAVE_DUR;
        return { ...wv, r: (1 - Math.pow(1 - p, 2)) * Math.hypot(w, h) * 0.6, p };
      });

      // Cercles de fond : se tracent du centre vers l'extérieur à l'entrée.
      ctx.lineWidth = 1;
      for (let i = 1; i <= RINGS; i++) {
        const r = i * gap;
        const prog = Math.min(1, Math.max(0, (t - i * 0.02) / 0.6));
        if (prog <= 0) continue;
        const fade = 1 - (r / maxR) * 0.75;
        const near = canHover ? Math.max(0, 1 - Math.abs(Math.hypot(pointer.x - cx, pointer.y - cy) - r) / 120) : 0;
        ctx.globalAlpha = (0.2 + near * 0.2) * fade;
        ctx.strokeStyle = C.ring;
        ctx.beginPath();
        ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
        ctx.stroke();
      }

      // Arcs du « 404 » : fondu de gauche à droite après les cercles.
      ctx.lineCap = "round";
      for (const s of segs) {
        const appear = Math.min(1, Math.max(0, (t - 0.9 - (s.mx / w) * 0.5) / 0.3));
        if (appear <= 0) continue;
        const r = s.ring * gap;
        let hot = 0;
        for (const f of fronts) {
          const d = Math.hypot(s.mx - f.x, s.my - f.y);
          const behind = f.r - d;
          if (behind >= 0 && behind < 60) hot = Math.max(hot, (1 - behind / 60) * (f.strong ? 1 : 0.85));
        }
        const prox = canHover ? Math.max(0, 1 - Math.hypot(s.mx - pointer.x, s.my - pointer.y) / 120) : 0;
        ctx.globalAlpha = appear * Math.min(1, 0.55 + prox * 0.35 + hot * 0.45);
        ctx.strokeStyle = hot > 0.05 ? C.hot : C.arc;
        ctx.lineWidth = 3 + prox * 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, r, s.a0, s.a1);
        ctx.stroke();
      }

      // Point central et son halo qui pulse.
      const pulse = reduce ? 0 : (t % 2) / 2;
      ctx.globalAlpha = reduce ? 0.35 : 0.5 * (1 - pulse);
      ctx.fillStyle = C.hot;
      ctx.beginPath();
      ctx.arc(cx, cy, 4 + (reduce ? 6 : pulse * 18), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = C.dot;
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
    };

    const loop = (now: number) => {
      const t = (now - start) / 1000;
      if (t > ENTRY && t - lastAuto >= WAVE_EVERY) {
        lastAuto = t;
        waves.push({ x: cx, y: cy, t0: now, strong: false });
      }
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    layout();
    if (reduce) draw(performance.now());
    else raf = requestAnimationFrame(loop);

    // La police du « 404 » peut arriver après le premier dessin : on recalcule le masque.
    let alive = true;
    document.fonts?.ready.then(() => {
      if (!alive) return;
      layout();
      if (reduce) draw(performance.now());
    });

    const ro = new ResizeObserver(() => {
      layout();
      if (reduce) draw(performance.now());
    });
    ro.observe(box);

    const onVis = () => {
      if (reduce) return;
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", onVis);

    // Curseur : arcs proches et légère inclinaison (≤ 5°).
    const rx = gsap.quickTo(tl, "rotationX", { duration: 0.8, ease: "power3.out" });
    const ry = gsap.quickTo(tl, "rotationY", { duration: 0.8, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      if (reduce || e.pointerType !== "mouse") return;
      const b = cv.getBoundingClientRect();
      pointer.x = e.clientX - b.left;
      pointer.y = e.clientY - b.top;
      if (!light) {
        ry(((e.clientX / window.innerWidth) - 0.5) * 10);
        rx(-((e.clientY / window.innerHeight) - 0.5) * 10);
      }
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
      rx(0);
      ry(0);
    };
    // Tap ou clic : onde depuis le point touché ; sur le point central, onde forte + focus de la recherche.
    const onDown = (e: PointerEvent) => {
      if (reduce) return;
      const b = cv.getBoundingClientRect();
      const x = e.clientX - b.left;
      const y = e.clientY - b.top;
      const center = Math.hypot(x - cx, y - cy) < 28;
      waves.push({ x: center ? cx : x, y: center ? cy : y, t0: performance.now(), strong: center });
      if (center) document.getElementById(searchId)?.focus();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    cv.addEventListener("pointerdown", onDown);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cv.removeEventListener("pointerdown", onDown);
      gsap.killTweensOf(tl);
    };
  }, [searchId]);

  return (
    <div ref={wrap} className={styles.radar}>
      <div ref={tilt} className={styles.tilt}>
        <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
      </div>
    </div>
  );
}
