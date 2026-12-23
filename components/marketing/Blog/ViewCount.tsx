"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";

/**
 * Nombre de vues d'un article (app/api/views, lib/views.ts). Toutes les cartes d'une page partagent une
 * seule requête. Sur la page d'un article (`hit`), la lecture est comptée une fois par navigateur.
 * Tant que le nombre n'est pas connu (ou si le compteur est indisponible), rien ne s'affiche : la ligne
 * ne bouge pas, aucun « 0 » trompeur.
 */

type Counts = Record<string, number>;
let counts: Counts | null = null;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function set(next: unknown) {
  if (next && typeof next === "object") {
    counts = next as Counts;
    emit();
  }
}

function load() {
  loading ??= fetch("/api/views", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((d: { views?: unknown } | null) => set(d?.views))
    .catch(() => undefined);
  return loading;
}

const SEEN = "pk-blog-vu:";

function hit(slug: string) {
  try {
    if (localStorage.getItem(SEEN + slug)) return load();
    localStorage.setItem(SEEN + slug, "1");
  } catch {
    return load();
  }
  loading = fetch("/api/views", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug }) })
    .then((r) => (r.ok ? r.json() : null))
    .then((d: { views?: unknown } | null) => set(d?.views))
    .catch(() => undefined);
  return loading;
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

type Props = {
  slug: string;
  labels: { one: string; other: string };
  /** Page de l'article : compte la lecture (une fois par navigateur). */
  count?: boolean;
  lang?: string;
  className?: string;
};

export function ViewCount({ slug, labels, count = false, lang = "fr", className }: Props) {
  const n = useSyncExternalStore(
    subscribe,
    () => (counts ? (counts[slug] ?? 0) : null),
    () => null,
  );
  useEffect(() => {
    void (count ? hit(slug) : load());
  }, [slug, count]);

  if (n === null || (n === 0 && !count)) return null;
  const fmt = new Intl.NumberFormat(lang === "en" ? "en-US" : "fr-FR").format(n);
  return (
    <span className={className}>
      <Icon name="eye" />
      {fmt} {n > 1 ? labels.other : labels.one}
    </span>
  );
}
