"use client";

/**
 * Sons d'interface (décision SAGA du 21 déc. 2026 : actifs par défaut, joués seulement sur un geste).
 * - Jamais au chargement ni au simple survol ; rien si l'onglet est caché.
 * - Coupables par le bouton son (mémorisé dans localStorage) ou la touche M.
 * - Synthétisés avec Web Audio en attendant les fichiers libres validés par SAGA : quand un fichier
 *   existe dans FILES, il remplace la synthèse (préchargé au premier geste).
 */
import { useSyncExternalStore } from "react";

export type SoundName = "swoosh" | "swooshBack" | "click" | "open" | "close" | "press";

const STORAGE_KEY = "pkSound";
const VOLUME = 0.32;

/** Fichiers sous licence libre (à remplir après validation de SAGA). Ex. swoosh: "/sounds/swoosh.mp3". */
const FILES: Partial<Record<SoundName, string>> = {};

let ctx: AudioContext | null = null;
/** Instant du dernier son joué : le son de clic global (ClickSound) ne double pas un son déjà joué par le geste. */
let lastPlayed = -Infinity;

/** Vrai si un son a été joué il y a moins de `ms` millisecondes. */
export function playedWithin(ms: number): boolean {
  return typeof performance !== "undefined" && performance.now() - lastPlayed < ms;
}
const buffers = new Map<SoundName, AudioBuffer>();
const listeners = new Set<() => void>();

function readOn(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "0";
  } catch {
    return true;
  }
}

let on = typeof window === "undefined" ? true : readOn();

export function isSoundOn(): boolean {
  return on;
}

export function setSoundOn(value: boolean) {
  on = value;
  try {
    localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
  } catch {
    /* navigation privée : le choix vaut pour la page */
  }
  listeners.forEach((l) => l());
}

export function toggleSound() {
  setSoundOn(!on);
  // Retour immédiat : on entend le son qu'on vient d'activer.
  if (on) play("click");
}

/** État du son pour l'interface (bouton, libellé). */
export function useSoundOn(): boolean {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => on,
    () => true,
  );
}

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    void preloadFiles(ctx);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

async function preloadFiles(ac: AudioContext) {
  await Promise.all(
    (Object.entries(FILES) as [SoundName, string][]).map(async ([name, url]) => {
      try {
        const res = await fetch(url);
        buffers.set(name, await ac.decodeAudioData(await res.arrayBuffer()));
      } catch {
        /* fichier absent : la synthèse prend le relais */
      }
    }),
  );
}

/** Bruit blanc réutilisé par les swooshes. */
let noise: AudioBuffer | null = null;
function noiseBuffer(ac: AudioContext): AudioBuffer {
  if (noise && noise.sampleRate === ac.sampleRate) return noise;
  const len = Math.floor(ac.sampleRate * 0.6);
  noise = ac.createBuffer(1, len, ac.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return noise;
}

/** Souffle filtré dont la fréquence glisse : `up` monte (départ), sinon descend (retour). */
function swoosh(ac: AudioContext, t: number, dur: number, up: boolean, gain: number) {
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac);
  const band = ac.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 0.9;
  const [f0, f1] = up ? [420, 3200] : [2600, 380];
  band.frequency.setValueAtTime(f0, t);
  band.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(band).connect(g).connect(ac.destination);
  src.start(t);
  src.stop(t + dur + 0.02);
}

function tone(ac: AudioContext, t: number, f: number, dur: number, gain: number, type: OscillatorType = "triangle") {
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f * 0.62, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

/** Joue un son, seulement si le son est actif et l'onglet visible. À appeler depuis un geste. */
export function play(name: SoundName) {
  if (!on || typeof document === "undefined" || document.visibilityState !== "visible") return;
  const ac = audio();
  if (!ac) return;
  lastPlayed = performance.now();
  const t = ac.currentTime + 0.005;

  const file = buffers.get(name);
  if (file) {
    const src = ac.createBufferSource();
    const g = ac.createGain();
    g.gain.value = VOLUME;
    src.buffer = file;
    src.connect(g).connect(ac.destination);
    src.start(t);
    return;
  }

  switch (name) {
    case "swoosh":
      swoosh(ac, t, 0.38, true, VOLUME);
      break;
    case "swooshBack":
      swoosh(ac, t, 0.42, false, VOLUME * 0.8);
      break;
    case "open":
      swoosh(ac, t, 0.26, true, VOLUME * 0.55);
      break;
    case "close":
      swoosh(ac, t, 0.24, false, VOLUME * 0.5);
      break;
    case "click":
      tone(ac, t, 1500, 0.06, VOLUME * 0.45);
      break;
    case "press":
      // Petit « press » sourd : un corps grave très court + une attaque aiguë à peine audible.
      tone(ac, t, 640, 0.05, VOLUME * 0.4, "sine");
      tone(ac, t, 2400, 0.012, VOLUME * 0.12);
      break;
  }
}

/**
 * Le navigateur ne laisse jouer un son qu'après un vrai geste (clic, toucher, touche) : le scroll
 * à la molette n'en est pas un. On prépare donc le moteur audio au premier de ces gestes, pour que
 * les sons liés au scroll (liste des services) puissent jouer ensuite.
 */
if (typeof window !== "undefined") {
  const unlock = () => {
    audio();
    ["pointerdown", "keydown", "touchend"].forEach((type) => window.removeEventListener(type, unlock, true));
  };
  ["pointerdown", "keydown", "touchend"].forEach((type) => window.addEventListener(type, unlock, { capture: true, passive: true }));
}
