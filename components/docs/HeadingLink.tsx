"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import styles from "./Doc.module.css";

/**
 * Lien d'ancre d'un titre (réf. Build Australia) : visible au survol du titre ; un clic copie
 * l'adresse de la section et affiche « Lien copié » un court instant.
 */
export function HeadingLink({ id, label, copied }: { id: string; label: string; copied: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 1600);
    return () => clearTimeout(t);
  }, [done]);

  const copy = async () => {
    const url = `${location.origin}${location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      history.replaceState(null, "", `#${id}`);
      setDone(true);
    } catch {
      location.hash = id;
    }
  };

  return (
    <span className={styles.anchorWrap}>
      <button type="button" className={styles.anchor} onClick={copy} aria-label={label}>
        <Icon name="link" />
      </button>
      <span className={styles.copied} role="status" data-on={done || undefined}>
        {done ? copied : ""}
      </span>
    </span>
  );
}
