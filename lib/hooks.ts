"use client";

import { useSyncExternalStore } from "react";

/** Media query lue sans décalage d'hydratation (valeur serveur = `serverValue`). */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

/** `prefers-reduced-motion: reduce`. Côté serveur on suppose « réduit » : rien ne bouge avant hydratation. */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)", true);
}

/** Souris précise disponible (pas d'effet de curseur sur tactile). */
export function useCanHover(): boolean {
  return useMediaQuery("(hover: hover) and (pointer: fine)", false);
}

type NavigatorLite = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean; effectiveType?: string };
};

/**
 * Mode léger (appareils modestes, réseau lent). Détection simple au Sprint 0,
 * affinée au Sprint 5 (lib/device.ts).
 */
export function isLiteDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as NavigatorLite;
  const memory = nav.deviceMemory; // Chrome/Android seulement
  const cores = nav.hardwareConcurrency;
  const lowMemory = typeof memory === "number" && memory <= 2;
  // 4 cœurs seuls ne suffisent pas (beaucoup de portables) : on exige aussi peu de mémoire.
  const weakCpu = typeof cores === "number" && cores <= 4 && typeof memory === "number" && memory <= 4;
  const saveData = nav.connection?.saveData === true;
  const slowNet = /^(slow-2g|2g|3g)$/.test(nav.connection?.effectiveType ?? "");
  return lowMemory || weakCpu || saveData || slowNet;
}

const noopSubscribe = () => () => {};

export function useLiteMode(): boolean {
  return useSyncExternalStore(noopSubscribe, isLiteDevice, () => false);
}
