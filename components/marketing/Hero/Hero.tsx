"use client";

import { Fragment, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { MediaSlot } from "@/components/media/MediaSlot";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { play } from "@/lib/sound";
import type { LandingContent } from "@/content/landing.fr";
import styles from "./Hero.module.css";

type PhotoKey = "main" | "left" | "right";

const KEYS: PhotoKey[] = ["main", "left", "right"];

/** Écart des photos (en vw / vh) : chacune part de son côté, la grande descend sous la ligne de flottaison. */
const EVAC: Record<PhotoKey, { x: number; y: number; r: number }> = {
  left: { x: -62, y: 8, r: -24 },
  main: { x: 4, y: 78, r: 9 },
  right: { x: 64, y: -6, r: 26 },
};

/** Profondeur de la parallaxe souris (px pour un pointeur au bord de l'écran). */
const DEPTH: Record<PhotoKey, number> = { main: 10, left: 22, right: 28 };

/** Les photos reviennent seules après ce délai (s), sauf nouveau geste avant. */
const RETURN_AFTER = 2.6;

/**
 * #1 Hero (réf. itsasidejob.com).
 * Sprint 1A : composition immobile et responsive. Sprint 1B : mouvement et son —
 * - intro une fois par session (lettres qui tombent, bords d'abord ; photos qui montent ; barre ; rangée basse),
 *   version courte ensuite ;
 * - un clic, un toucher ou un glissement sur une photo les écarte (swoosh) ; elles reviennent seules ;
 *   au clavier, un bouton visible au focus fait le même geste ;
 * - parallaxe souris et dérive au scroll (souris précise, mouvement permis) ;
 * - mouvement réduit : pas d'intro ni de parallaxe, l'écart devient un fondu.
 * Chaque photo a ses calques (scroll › souris › écart › intro) : un effet par calque, jamais deux sur le même.
 */
export function Hero({ content }: { content: LandingContent["hero"] }) {
  const root = useRef<HTMLElement>(null);
  const [scattered, setScattered] = useState(false);
  const scatteredRef = useRef(false);
  const timer = useRef<gsap.core.Tween | null>(null);
  const reduceRef = useRef(true);
  const down = useRef<{ x: number; y: number } | null>(null);

  const scatterRef = useRef<(out: boolean) => void>(() => {});

  useGSAP(
    (_ctx, contextSafe) => {
      const el = root.current;
      if (!el || !contextSafe) return;
      const html = document.documentElement;
      const q = gsap.utils.selector(el);
      const slogan = q("[data-slogan]")[0] as HTMLElement;
      const intro = q("[data-photo-intro]");
      // Hors du scope du hero : document.querySelectorAll (gsap.utils.toArray serait limité au hero).
      const navItems = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-item]"));
      const bottom = q("[data-hero-intro], [data-hero-meta]");

      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
          fine: "(hover: hover) and (pointer: fine)",
          phone: "(max-width: 767px)",
        },
        (ctx) => {
          const { reduce, fine, phone } = ctx.conditions as { reduce: boolean; fine: boolean; phone: boolean };
          reduceRef.current = reduce;
          const release = () => html.classList.remove("intro-pending");

          if (reduce) {
            release();
            return;
          }

          // ── Intro ─────────────────────────────────────────
          const seen = html.classList.contains("intro-seen");
          const tl = gsap.timeline({
            defaults: { ease: EASE.out },
            onComplete: () => {
              try {
                sessionStorage.setItem("pkIntroSeen", "1");
              } catch {
                /* navigation privée */
              }
            },
          });

          if (phone) {
            // Téléphone : pas d’intro. Le hero est visible dès le premier affichage (rien n’est masqué
            // avant hydratation sous 768 px) : le texte et la grande photo s’affichent sans attendre le JS.
          } else if (seen) {
            // Version courte : un fondu d'ensemble, sans chorégraphie.
            tl.from([slogan, ...intro, ...navItems, ...bottom], { autoAlpha: 0, duration: 0.5, stagger: 0.02 }, 0);
          } else {
            // Lettres : elles tombent dans leur mot (masqué), les bords d'abord, le centre en dernier.
            // On garde le découpage après l'intro (le défaire faisait sauter l'espacement des mots).
            const split = SplitText.create(slogan, { type: "chars", charsClass: styles.char });
            slogan.classList.add(styles.masked);
            tl.from(split.chars, { yPercent: -115, duration: 0.95, stagger: { amount: 0.55, from: "edges" } }, 0)
              // Photos : elles montent du bas en se redressant (perspective du .stage).
              .from(intro, { y: "62svh", rotateX: 38, scale: 0.88, duration: 1.25, stagger: 0.09 }, 0.12)
              .from(navItems, { autoAlpha: 0, y: -14, duration: 0.7, stagger: 0.06 }, 1.05)
              .from(bottom, { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.08 }, 1.3)
              .add(() => slogan.classList.remove(styles.masked));
          }
          // Les états de départ sont posés : on peut montrer le hero (masqué avant hydratation).
          release();

          // ── Dérive au scroll : le hero reste collé, la section suivante le recouvre ──
          gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 } })
            .to(q("[data-photo-scroll='main']"), { yPercent: -18, ease: "none" }, 0)
            .to(q("[data-photo-scroll='left']"), { yPercent: -60, ease: "none" }, 0)
            .to(q("[data-photo-scroll='right']"), { yPercent: -85, ease: "none" }, 0)
            .to(q("[data-slogan-scroll]"), { scale: 0.94, opacity: 0.35, ease: "none" }, 0)
            .to(q("[data-hero-bottom]"), { opacity: 0, y: -24, ease: "none" }, 0);

          // ── Parallaxe souris (ordinateur seulement) ─────────
          if (fine) {
            const movers = KEYS.map((key) => {
              const target = q(`[data-photo-mouse='${key}']`)[0];
              return {
                d: DEPTH[key],
                x: gsap.quickTo(target, "x", { duration: 0.9, ease: "power3.out" }),
                y: gsap.quickTo(target, "y", { duration: 0.9, ease: "power3.out" }),
              };
            });
            const onMove = (e: PointerEvent) => {
              if (e.pointerType !== "mouse") return;
              const nx = e.clientX / window.innerWidth - 0.5;
              const ny = e.clientY / window.innerHeight - 0.5;
              movers.forEach((m) => {
                m.x(nx * m.d * 2);
                m.y(ny * m.d * 1.4);
              });
            };
            el.addEventListener("pointermove", onMove);
            return () => el.removeEventListener("pointermove", onMove);
          }
        },
      );

      // ── Écart des photos (créé dans le contexte : nettoyé au démontage) ──
      const scatter = contextSafe((out: boolean) => {
        const el = root.current;
        if (!el || out === scatteredRef.current) return;
        scatteredRef.current = out;
        setScattered(out);
        timer.current?.kill();
        play(out ? "swoosh" : "swooshBack");

        const layers = KEYS.map((key) => el.querySelector<HTMLElement>(`[data-photo-evac='${key}']`));
        if (reduceRef.current) {
          gsap.to(layers, { autoAlpha: out ? 0 : 1, duration: 0.3, ease: "none", overwrite: true });
        } else {
          KEYS.forEach((key, i) => {
            const v = EVAC[key];
            gsap.to(layers[i], {
              x: out ? `${v.x}vw` : 0,
              y: out ? `${v.y}vh` : 0,
              rotation: out ? v.r : 0,
              duration: out ? 0.8 : 1,
              delay: out ? i * 0.03 : (2 - i) * 0.05,
              ease: out ? EASE.inOut : "back.out(1.15)",
              overwrite: true,
            });
          });
        }
        if (out) timer.current = gsap.delayedCall(RETURN_AFTER, () => scatter(false));
      });
      scatterRef.current = scatter;

      // Polices chargées → hauteurs justes pour le scroll.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => {
        timer.current?.kill();
        mm.revert();
      };
    },
    { scope: root },
  );

  // Toucher, clic ou glissement sur une photo : même geste (le glissement joue aussi le swoosh).
  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.button > 0) return;
    down.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = () => {
    if (!down.current) return;
    down.current = null;
    scatterRef.current(!scatteredRef.current);
  };

  const photo = (key: PhotoKey) => (
    <div className={`${styles.photo} ${styles[key]}`} data-photo-scroll={key}>
      <div className={styles.layer} data-photo-mouse={key}>
        <div className={styles.layer} data-photo-evac={key}>
          <div className={`${styles.layer} ${styles.tilt}`} data-photo-intro={key}>
            <MediaSlot
              slot={`hero-${key}`}
              className={styles.media}
              sizes={key === "main" ? "(max-width: 767px) 70vw, 38vw" : "(max-width: 767px) 30vw, 16vw"}
              priority={key === "main"}
              quiet={key !== "main"}
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section ref={root} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.stage} data-stage>
        <div className={styles.group}>
          <div className={styles.sloganWrap} data-slogan-scroll>
            <h1 id="hero-title" className={styles.slogan} data-slogan>
              {/* Un mot ne se coupe jamais (« Cherchez-vous » se coupait sinon au trait d'union). */}
              {content.slogan.split(" ").map((word, i, all) => (
                <Fragment key={i}>
                  <span className={styles.word}>{word}</span>
                  {i < all.length - 1 ? " " : null}
                </Fragment>
              ))}
            </h1>
          </div>
          <div className={styles.photos} data-scattered={scattered || undefined}>
            {/* Zone de geste : les photos elles-mêmes ; le bouton clavier ci-dessous fait la même chose. */}
            <div className={styles.hit} onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (down.current = null)}>
              {photo("left")}
              {photo("main")}
              {photo("right")}
            </div>
            <button type="button" className={styles.revealBtn} aria-pressed={scattered} onClick={() => scatterRef.current(!scatteredRef.current)}>
              {scattered ? content.revealBack : content.reveal}
            </button>
          </div>
        </div>
      </div>

      <div className={styles.bottom} data-hero-bottom>
        <p className={styles.intro} data-hero-intro>
          {content.intro}
        </p>
        <p className={styles.meta} data-hero-meta>
          <span>{content.location}</span>
          <span className={styles.sep} aria-hidden="true">
            |
          </span>
          <a href="#a-propos" className={`${styles.scroll} hl-solo`}>
            {content.scroll} <span aria-hidden="true">↓</span>
          </a>
        </p>
      </div>
    </section>
  );
}
