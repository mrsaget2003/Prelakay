// Les textes légaux vivent dans l'application : ce script les recopie ici (data/legal/*.md).
// node scripts/legal-sync.mjs [chemin vers data/legal de l'application]   — --verifier : compare sans écrire.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const check = process.argv.includes("--verifier");
const source = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "../prelakay-PWA/data/legal";
if (!existsSync(source)) throw new Error(`Dossier introuvable : ${source}`);

const read = (p) => (existsSync(p) ? readFileSync(p, "utf8").replace(/\r\n/g, "\n") : "");
const gaps = readdirSync("data/legal")
  .filter((f) => f.endsWith(".md"))
  .filter((f) => {
    const text = read(join(source, f));
    if (!text) throw new Error(`Absent de l'application : ${f}`);
    if (text === read(join("data/legal", f))) return false;
    if (!check) writeFileSync(join("data/legal", f), text);
    return true;
  });
console.log(gaps.length ? `${check ? "Différents" : "Recopiés"} : ${gaps.join(", ")}` : "Aucun écart.");
if (check && gaps.length) process.exit(1);
