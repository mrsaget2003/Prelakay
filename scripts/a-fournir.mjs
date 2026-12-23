#!/usr/bin/env node
/**
 * Liste tout ce qui reste à fournir (master §0.5, Sprint 5 §5) :
 *   - chaînes marquées [COPY À VALIDER], [À CONFIRMER], [TEXTE JURIDIQUE À FOURNIR]
 *   - photos sans fichier (data/images/photos.json) et logos des boutiques (data/images/logo-reveal.json)
 * Avertit, n'échoue jamais. `--md` écrit docs/landing/qa/A-FOURNIR.md.
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const MARKER = /\[(COPY À VALIDER|À CONFIRMER|TEXTE JURIDIQUE À FOURNIR)\]/;

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : /\.(ts|tsx|mdx?)$/.test(d.name) ? [join(dir, d.name)] : [],
  );
}

const files = [
  ...walk(join(root, "content")),
  join(root, "lib", "media.ts"),
  join(root, "data", "images", "photos.json"),
  join(root, "data", "images", "logo-reveal.json"),
  join(root, "data", "faq", "landing-faq.json"),
  join(root, "data", "images", "take-action.json"),
  join(root, "data", "blog", "blog.json"),
  ...walk(join(root, "data", "blog", "md")),
].filter((f) => existsSync(f) && !f.endsWith("markers.ts"));

const found = { "COPY À VALIDER": [], "À CONFIRMER": [], "TEXTE JURIDIQUE À FOURNIR": [] };
for (const file of files) {
  readFileSync(file, "utf8")
    .split(/\r?\n/)
    .forEach((line, i) => {
      const m = line.match(MARKER);
      if (!m || line.trim().startsWith("*") || line.trim().startsWith("//") || line.includes("\"_lisezmoi\"")) return;
      found[m[1]].push(`${relative(root, file).replace(/\\/g, "/")}:${i + 1}  ${line.trim()}`);
    });
}

let emptySlots = [];
let logoCount = 0;
try {
  const photos = JSON.parse(readFileSync(join(root, "data", "images", "photos.json"), "utf8")).photos;
  // Les chemins sont écrits d'avance (.webp) : un slot est vide tant que son fichier n'est pas déposé.
  emptySlots = Object.entries(photos)
    .filter(([, p]) => !p.fichier || !existsSync(join(root, "public", "images", "assets", p.fichier)))
    .map(([slot, p]) => (p.fichier ? `${slot} (${p.fichier})` : slot));
  const logos = JSON.parse(readFileSync(join(root, "data", "images", "logo-reveal.json"), "utf8")).logos;
  logoCount = logos.length;
  logos
    .filter((l) => !existsSync(join(root, "public", "images", "assets", "logo-reveal", l.fichier ?? "")))
    .forEach((l) => emptySlots.push(`logo-reveal → ${l.fichier} (fichier introuvable)`));
  // Lettre d'information : Apps Script (docs/NEWSLETTER.md). Variables lues ici ou dans .env.local.
  const envLocal = existsSync(join(root, ".env.local")) ? readFileSync(join(root, ".env.local"), "utf8") : "";
  const hasEnv = (k) => Boolean(process.env[k]) || new RegExp(`^${k}=\\S+`, "m").test(envLocal);
  if (!hasEnv("APPS_SCRIPT_URL") || !hasEnv("APPS_SCRIPT_SECRET"))
    emptySlots.push("newsletter → APPS_SCRIPT_URL et APPS_SCRIPT_SECRET à définir sur le serveur (docs/NEWSLETTER.md)");
  const soc = JSON.parse(readFileSync(join(root, "data", "social.json"), "utf8")).socials;
  soc.filter((x) => !x.url).forEach((x) => emptySlots.push(`réseau ${x.label} → lien vide (data/social.json)`));
  const blog = JSON.parse(readFileSync(join(root, "data", "blog", "blog.json"), "utf8")).articles;
  blog.filter((a) => !a.publie).forEach((a) => emptySlots.push(`blog → « ${a.slug} » en brouillon (publie: false)`));
  blog
    .filter((a) => a.image && !existsSync(join(root, "public", "images", "assets", a.image)))
    .forEach((a) => emptySlots.push(`blog → couverture de « ${a.slug} » (${a.image})`));
  const ta = JSON.parse(readFileSync(join(root, "data", "images", "take-action.json"), "utf8"));
  if (!ta.image || !existsSync(join(root, "public", "images", "assets", ta.image)))
    emptySlots.push(`take-action (photo de fond facultative${ta.image ? ` : ${ta.image}` : ""})`);
} catch (e) {
  emptySlots = [`(data/images/*.json illisible : ${e.message})`];
}

const total = Object.values(found).reduce((n, l) => n + l.length, 0);
const out = [];
out.push(`\n⚠  À fournir : ${total} chaîne(s) marquée(s), ${emptySlots.length} slot(s) d'image vide(s).\n`);
for (const [k, list] of Object.entries(found)) {
  if (!list.length) continue;
  out.push(`[${k}] — ${list.length}`);
  list.forEach((l) => out.push(`  ${l}`));
  out.push("");
}
out.push(`[LOGOS DES BOUTIQUES] — ${logoCount} dans data/images/logo-reveal.json`);
out.push(`[SLOTS VIDES] — ${emptySlots.length}`);
out.push(`  ${emptySlots.join(", ")}`);
console.warn(out.join("\n"));

if (process.argv.includes("--md")) {
  const dir = join(root, "docs", "landing", "qa");
  mkdirSync(dir, { recursive: true });
  const md = [
    "# À fournir — landing prelakay.com",
    "",
    `Généré par \`npm run a-fournir -- --md\` le ${new Date().toISOString().slice(0, 10)}.`,
    "",
    ...Object.entries(found).flatMap(([k, list]) =>
      list.length ? [`## ${k} (${list.length})`, "", ...list.map((l) => `- \`${l.split("  ")[0]}\` — ${l.split("  ").slice(1).join(" ")}`), ""] : [],
    ),
    `## Slots d'images vides (${emptySlots.length})`,
    "",
    ...emptySlots.map((s) => `- ${s}`),
    "",
  ].join("\n");
  writeFileSync(join(dir, "A-FOURNIR.md"), md);
  console.warn(`→ ${relative(root, join(dir, "A-FOURNIR.md"))}`);
}
