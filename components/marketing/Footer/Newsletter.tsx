"use client";

import { useCallback, useId, useState, type FormEvent } from "react";
import { play } from "@/lib/sound";
import { Turnstile, TURNSTILE_KEY } from "@/components/ui/Turnstile";
import type { LandingContent } from "@/content/landing.fr";
import styles from "./Newsletter.module.css";

type State = "idle" | "sending" | "ok" | "error" | "soon" | "invalid" | "consent" | "captcha";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Lettre d'information du pied de page (réf. zypsy, planche 12) : un champ souligné « Votre e-mail »,
 * « ↳ S'inscrire », la case d'accord (décochée : on ne s'inscrit jamais par défaut) et un champ piège
 * invisible contre les robots. Même processus que la liste du lancement : POST vers /api/newsletter,
 * qui transmet à Google Apps Script (feuille « Abonnés » + e-mail de bienvenue, docs/NEWSLETTER.md).
 * Tant que le serveur n'a pas ses variables APPS_SCRIPT_*, la route répond « bientôt » et rien n'est gardé.
 * Cloudflare Turnstile (si NEXT_PUBLIC_TURNSTILE_SITE_KEY existe) : invisible pour la plupart des
 * visiteurs ; le jeton part avec l'adresse et ne sert qu'une fois (nouveau jeton après chaque envoi).
 */
export function Newsletter({ content, lang }: { content: LandingContent["footer"]["newsletter"]; lang: string }) {
  const id = useId();
  const [state, setState] = useState<State>("idle");
  const [token, setToken] = useState("");
  const [round, setRound] = useState(0);
  const [box, setBox] = useState(false);
  const onToken = useCallback((t: string) => setToken(t), []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const consent = form.get("consent") === "on";
    if (!EMAIL.test(email)) return setState("invalid");
    if (!consent) return setState("consent");
    if (TURNSTILE_KEY && !token) return setState("captcha");
    play("click");
    setState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, website: String(form.get("website") ?? ""), turnstile: token, locale: lang }),
      });
      const result = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: State };
      if (res.ok && result.ok) return setState("ok");
      const code = result.code;
      setState(code === "invalid" || code === "consent" || code === "soon" || code === "captcha" ? code : "error");
      setRound((n) => n + 1);
    } catch {
      setState("error");
      setRound((n) => n + 1);
    }
  };

  const reset = () => state !== "idle" && state !== "sending" && setState("idle");
  const message = { idle: "", sending: "", ok: "", error: content.error, soon: content.soon, invalid: content.invalid, consent: content.consentMissing, captcha: box ? content.captchaBox : content.captcha }[state];

  return (
    <div id="lettre" className={styles.newsletter}>
      <p className={styles.title}>{content.title}</p>
      <p className={styles.text}>{content.text}</p>
      {state === "ok" ? (
        <p className={styles.done} role="status">
          {content.ok}
        </p>
      ) : (
        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <label htmlFor={`${id}-email`} className={styles.label}>
            {content.label}
          </label>
          <div className={styles.row}>
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              maxLength={254}
              placeholder={content.placeholder}
              className={styles.input}
              aria-invalid={state === "invalid" || undefined}
              aria-describedby={`${id}-msg`}
              onChange={reset}
              required
            />
            <button type="submit" className={`${styles.submit} hl-solo`} disabled={state === "sending"}>
              <span aria-hidden="true">↳ </span>
              {state === "sending" ? content.sending : content.submit}
            </button>
          </div>
          {/* Champ piège : invisible et hors du clavier ; un robot qui le remplit n'est pas inscrit. */}
          <input className={styles.trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label className={styles.consent}>
            <input type="checkbox" name="consent" className={styles.check} aria-invalid={state === "consent" || undefined} onChange={reset} />
            <span>{content.consent}</span>
          </label>
          <Turnstile onToken={onToken} onInteractive={setBox} resetKey={round} className={styles.captcha} />
          <p id={`${id}-msg`} className={styles.msg} data-state={state} aria-live="polite">
            {message}
          </p>
        </form>
      )}
    </div>
  );
}
