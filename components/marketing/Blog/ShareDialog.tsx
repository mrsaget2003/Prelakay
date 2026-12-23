"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import { play } from "@/lib/sound";
import styles from "./ShareDialog.module.css";

/**
 * Partage d'un article (demande de SAGA, 23 déc. 2026 : la fenêtre « Partager ce produit » de
 * l'application, en plus soignée). On voit d'abord ce qui part (couverture, titre, temps de lecture),
 * puis les réseaux avec leurs vrais logos (public/images/social/, mêmes fichiers que l'application),
 * le partage du téléphone quand il existe, et le lien avec « Copier ».
 *
 * <dialog> natif : focus gardé dans la fenêtre, Échap ferme, le focus revient au bouton. Le défilement
 * doux (Lenis) est bloqué pendant l'ouverture. Entrée : la carte monte et grandit légèrement, les
 * réseaux arrivent en cascade ; mouvement réduit : tout apparaît d'un coup.
 * Angles droits partout (identité du site : aucun arrondi).
 */

export type ShareLabels = {
  button: string;
  title: string;
  sendWith: string;
  sms: string;
  link: string;
  copy: string;
  copied: string;
  close: string;
  text: string;
  newTab: string;
};

type Props = {
  url: string;
  title: string;
  cover?: string;
  meta: string;
  labels: ShareLabels;
};

const enc = encodeURIComponent;

export function ShareDialog({ url, title, cover, meta, labels }: Props) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [copied, setCopied] = useState(false);
  const [canNative, setCanNative] = useState(false);
  const { lock, unlock } = useSmoothScroll();

  useEffect(() => {
    // Lu après le montage : le serveur ne connaît pas navigator.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanNative(typeof navigator.share === "function");
    return () => window.clearTimeout(timer.current);
  }, []);

  const open = () => {
    play("click");
    dialog.current?.showModal();
    lock();
  };
  const close = useCallback(() => dialog.current?.close(), []);

  const copy = async (): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Presse-papiers refusé (page non sécurisée, permission) : on sélectionne le lien pour un copier manuel.
      const input = dialog.current?.querySelector<HTMLInputElement>("input");
      input?.select();
      return false;
    }
    play("click");
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
    return true;
  };

  // Instagram n'a pas d'adresse de partage : sur téléphone et tablette, la feuille de partage du système (Instagram y
  // figure) ; ailleurs, le lien est copié (« Copié » s'affiche) puis Instagram s'ouvre dans un onglet.
  const shareInstagram = async () => {
    // Feuille du système seulement sur écran tactile : sur ordinateur, elle ne propose pas Instagram.
    if (canNative && window.matchMedia("(pointer: coarse)").matches) {
      play("click");
      await navigator.share({ title, text: labels.text, url }).catch(() => undefined);
      return;
    }
    await copy();
    window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
  };

  const text = `${labels.text} ${title}`;
  // Cinq réseaux, dans l'ordre choisi par SAGA (23 déc. 2026).
  type Net = { label: string; logo: string; href?: string };
  const nets: Net[] = [
    { label: labels.sms, logo: "/images/social/message.png", href: `sms:?&body=${enc(`${text} ${url}`)}` },
    { label: "Facebook", logo: "/images/social/fb.png", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { label: "Instagram", logo: "/images/social/ig.png" },
    { label: "X", logo: "/images/social/x.png", href: `https://x.com/intent/post?url=${enc(url)}&text=${enc(text)}` },
    { label: "LinkedIn", logo: "/images/social/in.png", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
  ];
  const display = url.replace(/^https?:\/\//, "");

  return (
    <>
      <button type="button" className={styles.trigger} onClick={open} aria-haspopup="dialog">
        <Icon name="share" />
        {labels.button}
      </button>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={`${id}-t`}
        data-lenis-prevent
        onClose={() => {
          unlock();
          setCopied(false);
        }}
        onClick={(e) => {
          // Clic sur le voile (hors de la carte) : on ferme.
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className={styles.card}>
          <div className={styles.head}>
            <h2 id={`${id}-t`} className={styles.title}>
              {labels.title}
            </h2>
            <button type="button" className={styles.close} onClick={close} aria-label={labels.close}>
              <Icon name="xmark" />
            </button>
          </div>

          <div className={styles.preview}>
            {cover ? (
              <Image src={cover} alt="" width={128} height={128} sizes="64px" className={styles.thumb} />
            ) : (
              <span className={`${styles.thumb} ${styles.thumbMesh}`} aria-hidden="true">
                <Image src="/logo/_simple/secondary-logo-white.svg" alt="" width={28} height={28} />
              </span>
            )}
            <span className={styles.previewText}>
              <b className={styles.previewTitle}>{title}</b>
              <span className={styles.previewMeta}>{meta}</span>
            </span>
          </div>

          <p className={styles.label}>{labels.sendWith}</p>
          <ul className={styles.nets}>
            {nets.map((n, i) => (
              <li key={n.label} style={{ ["--i" as string]: i }}>
                {n.href ? (
                  <a
                    href={n.href}
                    className={styles.net}
                    {...(n.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    onClick={() => play("click")}
                  >
                    <Image src={n.logo} alt="" width={52} height={52} sizes="52px" className={styles.logo} />
                    <span className={styles.netLabel}>{n.label}</span>
                    {n.href.startsWith("http") && <span className="sr-only"> {labels.newTab}</span>}
                  </a>
                ) : (
                  <button type="button" className={styles.net} onClick={() => void shareInstagram()}>
                    <Image src={n.logo} alt="" width={52} height={52} sizes="52px" className={styles.logo} />
                    <span className={styles.netLabel}>{n.label}</span>
                  </button>
                )}
              </li>
            ))}
          </ul>

          <div className={styles.linkBox} data-copied={copied || undefined}>
            <label className="sr-only" htmlFor={`${id}-u`}>
              {labels.link}
            </label>
            <Icon name="link" className={styles.linkIcon} />
            <input id={`${id}-u`} className={styles.url} value={display} readOnly onFocus={(e) => e.currentTarget.select()} />
            <button type="button" className={styles.copy} onClick={() => void copy()} aria-live="polite">
              <span className={styles.copyIcon} key={copied ? "ok" : "copy"}>
                <Icon name={copied ? "checkSimple" : "copy"} />
              </span>
              {copied ? labels.copied : labels.copy}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
