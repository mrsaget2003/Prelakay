/** Système de mouvement commun (master §5). Toute animation part d'ici. */
export const EASE = {
  out: "expo.out", // entrées, révélations
  inOut: "power3.inOut", // transitions de panneaux, menu
  soft: "power2.out", // survols
  spring: "back.out(1.4)", // petits rebonds (lettres du preloader)
} as const;

export const DUR = { xs: 0.2, sm: 0.35, md: 0.6, lg: 0.9, xl: 1.2 } as const;

export const STAGGER = { letters: 0.045, lines: 0.08, items: 0.06 } as const;

/** Ombre douce des images flottantes (master §5.5). */
export const FLOAT_SHADOW = "0 30px 60px -20px rgba(11,12,16,.35)";
