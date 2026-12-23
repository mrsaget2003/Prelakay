"use client";

import { useEffect, useRef, useState } from "react";
import { storeUrl, type StoreKey } from "@/lib/app-links";
import { Icon } from "@/components/ui/Icon";
import styles from "./StoreButtons.module.css";

type Label = { small: string; name: string };

function StoreIcon({ store }: { store: StoreKey }) {
  return <Icon brand={store === "android" ? "googlePlay" : "apple"} className={styles.storeIcon} />;
}

/**
 * Boutons Google Play et App Store, dessinés dans la charte (pas les badges officiels).
 * data/app.json : magasin actif (on + url) → lien ; sinon bouton grisé, bulle « À venir » au survol,
 * au focus clavier ou au toucher.
 */
export function StoreButtons({ googlePlay, appStore, soon, label }: { googlePlay: Label; appStore: Label; soon: string; label: string }) {
  const items: { store: StoreKey; text: Label }[] = [
    { store: "android", text: googlePlay },
    { store: "ios", text: appStore },
  ];
  return (
    <ul className={styles.row} aria-label={label}>
      {items.map((it) => (
        <li key={it.store}>
          <StoreButton {...it} soon={soon} />
        </li>
      ))}
    </ul>
  );
}

function StoreButton({ store: storeKey, text, soon }: { store: StoreKey; text: Label; soon: string }) {
  const url = storeUrl(storeKey);
  const [tip, setTip] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const inner = (
    <>
      <StoreIcon store={storeKey} />
      <span className={styles.text}>
        <span className={styles.small}>{text.small}</span>
        <span className={styles.name}>{text.name}</span>
      </span>
    </>
  );

  if (url) {
    return (
      <a className={styles.btn} href={url} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }

  const tipId = `store-tip-${storeKey}`;
  return (
    <span className={styles.wrap} data-tip={tip || undefined}>
      <button
        type="button"
        className={styles.btn}
        aria-disabled="true"
        aria-describedby={tipId}
        onClick={() => {
          // Toucher : la bulle s'affiche un instant (au survol et au clavier, le CSS s'en charge).
          setTip(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setTip(false), 1800);
        }}
      >
        {inner}
      </button>
      <span id={tipId} role="tooltip" className={styles.tip}>
        {soon}
      </span>
    </span>
  );
}
