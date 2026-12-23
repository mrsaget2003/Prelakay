import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Vues des articles du blog (demande de SAGA, 23 déc. 2026 : « toujours dans un JSON, qui s'incrémente »).
 *
 * Deux magasins, choisis tout seuls :
 *  1. La feuille Google de la lettre d'information (onglet « Vues »), par le même relais Apps Script et
 *     le même secret (APPS_SCRIPT_URL, APPS_SCRIPT_SECRET ; action « vues » de apps-script/Code.gs).
 *     C'est le magasin du site publié : sur Netlify, les fichiers du site sont en lecture seule.
 *  2. data/blog/views.json, si Apps Script n'est pas configuré ou ne connaît pas encore l'action
 *     (ancienne version déployée) : lu et réécrit sur le disque, ce qui marche en local (npm run dev).
 *     Sur Netlify, l'écriture échoue sans bruit et le compteur affiche la valeur du fichier.
 */

type Counts = Record<string, number>;

const FILE = join(process.cwd(), "data", "blog", "views.json");
const SLUG = /^[a-z0-9-]{1,80}$/;

/** Réponses d'Apps Script gardées 60 s (une seule lecture de la feuille pour toutes les cartes). */
let cached: { at: number; counts: Counts } | null = null;

async function viaScript(hit?: string): Promise<Counts | null> {
  const url = process.env.APPS_SCRIPT_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;
  if (!url || !secret) return null;
  if (!hit && cached && Date.now() - cached.at < 60_000) return cached.counts;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "vues", secret, ...(hit ? { hit } : {}) }),
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(8_000),
    });
    const data = (await res.json()) as { ok?: boolean; vues?: unknown };
    if (!res.ok || data.ok !== true || !data.vues || typeof data.vues !== "object") return null;
    const counts: Counts = {};
    for (const [k, v] of Object.entries(data.vues as Record<string, unknown>)) {
      if (SLUG.test(k) && Number.isFinite(Number(v))) counts[k] = Math.max(0, Math.floor(Number(v)));
    }
    cached = { at: Date.now(), counts };
    return counts;
  } catch {
    return null;
  }
}

async function readJson(): Promise<{ raw: Record<string, unknown>; counts: Counts }> {
  try {
    const raw = JSON.parse(await readFile(FILE, "utf8")) as Record<string, unknown>;
    const vues = (raw.vues && typeof raw.vues === "object" ? raw.vues : {}) as Record<string, unknown>;
    const counts: Counts = {};
    for (const [k, v] of Object.entries(vues)) if (SLUG.test(k) && Number.isFinite(Number(v))) counts[k] = Number(v);
    return { raw, counts };
  } catch {
    return { raw: {}, counts: {} };
  }
}

/** Une écriture à la fois : deux lectures simultanées ne perdent pas une vue. */
let queue: Promise<unknown> = Promise.resolve();

async function hitJson(slug: string): Promise<Counts> {
  const run = queue.then(async () => {
    const { raw, counts } = await readJson();
    const next = { ...counts, [slug]: (counts[slug] ?? 0) + 1 };
    try {
      await writeFile(FILE, `${JSON.stringify({ ...raw, vues: next }, null, 2)}\n`, "utf8");
      return next;
    } catch {
      return counts; // disque en lecture seule (site publié) : rien n'est compté ici
    }
  });
  queue = run.catch(() => undefined);
  return run;
}

export async function getViews(): Promise<Counts> {
  return (await viaScript()) ?? (await readJson()).counts;
}

export async function addView(slug: string): Promise<Counts> {
  return (await viaScript(slug)) ?? (await hitJson(slug));
}
