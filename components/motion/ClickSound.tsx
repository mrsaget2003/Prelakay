"use client";

import { useEffect } from "react";
import { play, playedWithin } from "@/lib/sound";

/**
 * Un petit « clic » à chaque clic sur un élément cliquable de la landing (SAGA, 22 déc. 2026).
 * - Seulement les éléments qui agissent (liens, boutons, onglets, cases…), jamais un clic dans le vide.
 * - Pas de doublon : si le geste a déjà joué son propre son (swoosh du hero, menu, FAQ…), on se tait.
 * - Respecte le reste du module son : coupé par le bouton son ou la touche M, rien si l'onglet est caché.
 * - Un élément (ou une zone) marqué `data-no-sound` reste silencieux.
 * Écoute sur window, en fin de propagation : les gestionnaires de React ont déjà joué leur son.
 */
const CLICKABLE = [
  "a[href]",
  "button",
  "summary",
  "label",
  "select",
  'input[type="checkbox"]',
  'input[type="radio"]',
  'input[type="submit"]',
  'input[type="button"]',
  '[role="button"]',
  '[role="link"]',
  '[role="tab"]',
  '[role="switch"]',
  '[role="checkbox"]',
  '[role="option"]',
  '[role="menuitem"]',
].join(",");

export function ClickSound() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.(CLICKABLE);
      if (!el || el.closest("[data-no-sound]")) return;
      if ((el as HTMLButtonElement).disabled || el.getAttribute("aria-disabled") === "true") return;
      // un label relance un clic sur sa case : un seul son pour les deux
      if (playedWithin(80)) return;
      play("click");
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);
  return null;
}
