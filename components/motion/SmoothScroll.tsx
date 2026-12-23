"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { isLiteDevice } from "@/lib/hooks";

type ScrollTarget = string | number | HTMLElement;

type SmoothScrollApi = {
  /** Instance Lenis, `null` en reduced-motion ou en mode léger (scroll natif). */
  lenis: Lenis | null;
  /** Bloque le scroll (preloader, menu). Compteur : chaque lock appelle son unlock. */
  lock: () => void;
  unlock: () => void;
  scrollTo: (target: ScrollTarget, opts?: { offset?: number; duration?: number }) => void;
};

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null);

/**
 * Lenis synchronisé avec ScrollTrigger (lerp 0.1, molette lissée).
 * Désactivé si `prefers-reduced-motion: reduce` ou mode léger.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const locks = useRef(0);
  // Ref en plus de l'état : lock/unlock restent stables même s'ils ont été capturés avant la création de Lenis.
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let instance: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduce && !isLiteDevice()) {
      instance = new Lenis({ lerp: 0.1, smoothWheel: true, autoRaf: false });
      instance.on("scroll", ScrollTrigger.update);
      tick = (time: number) => instance?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      // Déjà verrouillé par un composant monté avant nous (preloader) ?
      if (locks.current > 0) instance.stop();
      lenisRef.current = instance;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- instance créée côté client seulement
      setLenis(instance);
    }

    // Les polices changent les hauteurs : recalcul des déclencheurs une fois chargées.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      if (tick) gsap.ticker.remove(tick);
      instance?.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  const lock = useCallback(() => {
    locks.current += 1;
    if (locks.current === 1) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = "hidden";
    }
  }, []);

  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current === 0) {
      document.documentElement.style.overflow = "";
      lenisRef.current?.start();
    }
  }, []);

  const scrollTo = useCallback<SmoothScrollApi["scrollTo"]>(
    (target, opts = {}) => {
      if (lenis) {
        lenis.scrollTo(target, { offset: opts.offset ?? 0, duration: opts.duration ?? 1.2 });
        return;
      }
      const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
      const top =
        typeof el === "number" ? el : el instanceof HTMLElement ? el.getBoundingClientRect().top + window.scrollY : 0;
      window.scrollTo({ top: top + (opts.offset ?? 0) });
    },
    [lenis],
  );

  const api = useMemo(() => ({ lenis, lock, unlock, scrollTo }), [lenis, lock, unlock, scrollTo]);

  return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>;
}

export function useSmoothScroll(): SmoothScrollApi {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) throw new Error("useSmoothScroll doit être utilisé sous <SmoothScroll>.");
  return ctx;
}

/** Raccourci demandé par la spec (Sprint 0) : l'instance Lenis ou null. */
export function useLenis(): Lenis | null {
  return useSmoothScroll().lenis;
}
