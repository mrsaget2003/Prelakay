"use client";

import { useEffect, useRef } from "react";

/**
 * Cloudflare Turnstile (demande de SAGA, 23 déc. 2026) : la vérification « je ne suis pas un robot » du
 * formulaire de la lettre, sans dépendance. Même composant que l'application (prelakay-PWA,
 * components/ui/Turnstile.tsx) : le script officiel est chargé seulement si
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY existe ; sans clé, rien ne s'affiche et le formulaire marche comme avant.
 * Apparence « interaction-only » : invisible pour la plupart des visiteurs, une case n'apparaît que si
 * Cloudflare doute. Le jeton est revérifié par /api/newsletter avant tout envoi.
 */
export const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TS = {
  render: (el: HTMLElement, o: Record<string, unknown>) => string;
  remove: (id: string) => void;
  reset: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TS;
  }
}

function load(): Promise<TS> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((ok, ko) => {
    let sc = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (!sc) {
      sc = document.createElement("script");
      sc.src = SRC;
      sc.async = true;
      document.head.appendChild(sc);
    }
    sc.addEventListener("load", () => (window.turnstile ? ok(window.turnstile) : ko(new Error("turnstile"))));
    sc.addEventListener("error", () => ko(new Error("turnstile")));
  });
}

type Props = {
  onToken: (token: string) => void;
  /** Cloudflare affiche la case à cocher (true) ou l’a retirée (false). */
  onInteractive?: (shown: boolean) => void;
  /** Change de valeur pour demander un nouveau jeton (un jeton ne sert qu'une fois). */
  resetKey?: number;
  className?: string;
};

export function Turnstile({ onToken, onInteractive, resetKey = 0, className }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef("");
  const cb = useRef(onToken);
  const shown = useRef(onInteractive);
  useEffect(() => {
    cb.current = onToken;
    shown.current = onInteractive;
  }, [onToken, onInteractive]);

  useEffect(() => {
    if (!TURNSTILE_KEY || !box.current) return;
    let off = false;
    load()
      .then((ts) => {
        if (off || !box.current) return;
        widget.current = ts.render(box.current, {
          sitekey: TURNSTILE_KEY,
          language: "fr",
          theme: "dark",
          appearance: "interaction-only",
          action: "newsletter",
          callback: (t: string) => cb.current(t),
          "expired-callback": () => cb.current(""),
          "error-callback": () => cb.current(""),
          "before-interactive-callback": () => shown.current?.(true),
          "after-interactive-callback": () => shown.current?.(false),
        });
      })
      .catch(() => cb.current(""));
    return () => {
      off = true;
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = "";
    };
  }, []);

  useEffect(() => {
    if (resetKey && widget.current) {
      cb.current("");
      window.turnstile?.reset(widget.current);
    }
  }, [resetKey]);

  return TURNSTILE_KEY ? <div ref={box} className={className} /> : null;
}

