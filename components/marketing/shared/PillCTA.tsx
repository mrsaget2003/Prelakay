"use client";

import { play } from "@/lib/sound";
import styles from "./PillCTA.module.css";

/**
 * Bouton compact (réf. itsasidejob.com « Talk to us ») : carré blanc + texte sur fond Lagon.
 * Survol : le carré pivote et s'arrondit, le fond fonce. Zone de clic de 44 px.
 */
export function PillCTA({ href, children, className }: { href: string; children: string; className?: string }) {
  return (
    <a href={href} className={[styles.pill, className].filter(Boolean).join(" ")} onClick={() => play("click")}>
      <span className={styles.square} aria-hidden="true" />
      {children}
    </a>
  );
}
