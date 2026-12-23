"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { play, toggleSound, useSoundOn } from "@/lib/sound";
import { gsap } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import type { LandingContent } from "@/content/landing.fr";
import styles from "./Nav.module.css";

type Props = { content: LandingContent["nav"] };

/**
 * Barre de navigation (réf. itsasidejob.com) : logo à gauche, liens séparés par des virgules au
 * centre, bouton « Commencer » à droite, et dessous une ligne discrète (Connexion · son).
 * Sous 768 px : logo, bouton, et un bouton « Menu » qui ouvre un panneau plein écran.
 * Sprint 1B : le panneau se déroule depuis le haut (masque), les liens montent un à un, avec un son
 * à l'ouverture et à la fermeture ; la fermeture rejoue le geste à l'envers avant de cacher le panneau.
 * En mouvement réduit, le panneau apparaît et disparaît sans transition. L'intro de la barre est
 * jouée par le hero (éléments `data-nav-item`).
 */
export function Nav({ content }: Props) {
  const soundOn = useSoundOn();
  const [open, setOpen] = useState(false);
  // `shown` reste vrai pendant l'animation de fermeture (le panneau n'est caché qu'à la fin).
  const [shown, setShown] = useState(false);
  const { lock, unlock } = useSmoothScroll();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const close = useCallback(() => {
    setOpen(false);
    unlock();
    toggleRef.current?.focus();
    play("close");
    const panel = panelRef.current;
    if (!panel || reduced()) {
      setShown(false);
      return;
    }
    gsap.to(panel, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.45,
      ease: EASE.inOut,
      overwrite: true,
      onComplete: () => setShown(false),
    });
  }, [unlock]);

  const openMenu = () => {
    setShown(true);
    setOpen(true);
    lock();
    play("open");
  };

  // Ouverture : le panneau se déroule (masque), puis les liens montent dans leur ligne.
  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel || reduced()) return;
    const tl = gsap.timeline();
    tl.fromTo(panel, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: EASE.inOut })
      .fromTo(
        panel.querySelectorAll("[data-panel-link]"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.7, stagger: 0.05, ease: EASE.out },
        0.18,
      )
      .fromTo(panel.querySelectorAll("[data-panel-foot] > *"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.05, ease: EASE.out }, 0.35);
    return () => {
      tl.kill();
    };
  }, [open]);

  // Échap ferme ; Tab reste dans [bouton Fermer + panneau].
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [toggleRef.current, ...Array.from(panelRef.current?.querySelectorAll<HTMLElement>("a, button") ?? [])].filter(
        (el): el is HTMLElement => Boolean(el),
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Le panneau n'existe que sous 768 px : s'il est ouvert quand l'écran s'élargit, on le ferme.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && close();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open, close]);

  // Au scroll (attributs posés directement : pas de rendu React) :
  // - `data-scrolled` : fondu sous la barre dès qu'on a défilé ;
  // - `data-theme` : la barre passe en clair au-dessus d'une section `data-theme="dark"` (comme Sidejob).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const root = rootRef.current;
      if (!root) return;
      root.toggleAttribute("data-scrolled", window.scrollY > 8);
      const y = 40; // milieu de la barre
      const dark = Array.from(document.querySelectorAll<HTMLElement>("[data-theme='dark']")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom > y;
      });
      root.dataset.theme = dark ? "dark" : "light";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Filet de sécurité : une section sombre qui croise la ligne de la barre déclenche aussi la mise à
    // jour (retour à une position mémorisée, ancre, défilement piloté sans événement « scroll »).
    const io = new IntersectionObserver(onScroll, { rootMargin: "-40px 0px -50% 0px", threshold: [0, 1] });
    document.querySelectorAll("[data-theme='dark']").forEach((el) => io.observe(el));
    const late = window.setTimeout(update, 600); // après la restauration de position du navigateur
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(late);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const soundLabel = soundOn ? content.sound.on : content.sound.off;

  return (
    <div ref={rootRef} className={styles.root} data-nav-root data-open={open || undefined}>
      <header className={styles.header} data-nav-header>
        <div className={styles.bar} data-nav-bar>
          <Link href={content.home} className={styles.logo} aria-label={content.homeLabel} data-nav-item>
            <Image src="/logo/_simple/full-logo-lagon.svg" alt="" width={2324} height={772} priority unoptimized className={`${styles.logoImg} ${styles.logoLight}`} />
            <Image src="/logo/_simple/full-logo-white.svg" alt="" width={2324} height={772} unoptimized className={`${styles.logoImg} ${styles.logoDark}`} />
          </Link>

          <nav className={styles.links} aria-label={content.linksLabel} data-nav-item>
            <ul>
              {content.links.map((link, i) => (
                <Fragment key={link.href}>
                  <li>
                    <a href={link.href} className={styles.link}>
                      {link.label}
                      {i < content.links.length - 1 && <span className={styles.comma}>,</span>}
                    </a>
                  </li>
                  {i < content.links.length - 1 && " "}
                </Fragment>
              ))}
            </ul>
          </nav>

          <div className={styles.right} data-nav-item>
            <a href={content.start.href} className={styles.cta} onClick={() => play("click")}>
              <span className={styles.ctaSquare} aria-hidden="true" />
              {content.start.label}
            </a>
            <button
              ref={toggleRef}
              type="button"
              className={styles.menuBtn}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={open ? close : openMenu}
            >
              <span className={styles.menuIcon} aria-hidden="true">
                <i />
                <i />
              </span>
              <span>{open ? content.menu.close : content.menu.open}</span>
            </button>
            <p className={`${styles.sub} hl-group`}>
              <a href={content.login.href} className={`${styles.subLink} hl`}>
                {content.login.label}
              </a>
              <span aria-hidden="true">·</span>
              <button type="button" className={`${styles.subLink} hl`} aria-pressed={soundOn} onClick={toggleSound} title={content.sound.hint}>
                {soundLabel}
              </button>
            </p>
          </div>
        </div>
      </header>

      <div
        ref={panelRef}
        id="site-menu"
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={content.menu.label}
        hidden={!shown}
        inert={!open}
      >
        <ul className={`${styles.panelLinks} hl-group`}>
          {content.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={`${styles.panelLink} hl`} onClick={close} data-panel-link>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.panelFoot} data-panel-foot>
          <a href={content.start.href} className={`${styles.cta} ${styles.ctaBig}`} onClick={() => play("click")}>
            <span className={styles.ctaSquare} aria-hidden="true" />
            {content.start.label}
          </a>
          <a href={content.login.href} className={styles.ghost}>
            {content.login.label}
          </a>
          <button type="button" className={styles.soundBtn} aria-pressed={soundOn} onClick={toggleSound}>
            <span className={styles.soundDot} data-on={soundOn || undefined} aria-hidden="true" />
            {soundLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
