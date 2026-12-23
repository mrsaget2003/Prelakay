/**
 * Registre des slots d'images (master §8). Une image = un slot nommé.
 * Ce que SAGA modifie (fichier, texte alternatif) vit dans data/images/photos.json ; ici, seulement le
 * format imposé par la mise en page. Mode d'emploi : data/images/LISEZMOI.md.
 * `src` absent (fichier null, ou fichier pas encore déposé) → <MediaSlot> affiche le placeholder (dégradé Lagon).
 * Les logos des boutiques ne sont pas des slots : data/images/logo-reveal.json.
 */
import photos from "@/data/images/photos.json";

export type Ratio = "4/3" | "16/10" | "16/9" | "3/4" | "1/1";

export type MediaEntry = {
  slot: string;
  alt: string;
  ratio: Ratio;
  src?: string;
};

type PhotoData = { fichier: string | null; alt: string | null };
const DATA = photos.photos as Record<string, PhotoData>;

/** Dossier public des photos : le chemin du JSON est relatif à ce dossier. */
export const ASSETS_DIR = "/images/assets/";

/** Fichiers présents dans public/images/assets/, relevés par next.config.ts au démarrage et à la construction. */
const PRESENT = new Set<string>(JSON.parse(process.env.MEDIA_FILES || "[]") as string[]);

/** Vrai si le fichier (chemin relatif à public/images/assets/) a bien été déposé. */
export const hasAsset = (file: string) => PRESENT.has(file.replace(/^\/+/, "").normalize("NFC"));

/** Chemin public d'un fichier de public/images/assets/ (les accents et espaces sont encodés). */
export const assetUrl = (file: string) => encodeURI(ASSETS_DIR + file.replace(/^\/+/, ""));

const entry = (slot: string, ratio: Ratio): MediaEntry => {
  const d = DATA[slot];
  return {
    slot,
    ratio,
    // alt null (ou absent) : photo décorative, alt vide (rien n'est lu par les lecteurs d'écran).
    alt: typeof d?.alt === "string" ? d.alt : "",
    src: d?.fichier && hasAsset(d.fichier) ? assetUrl(d.fichier) : undefined,
  };
};

const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

/** Mots de la liste services (Sprint 2, #4), mêmes slugs que content/landing.fr.ts › services.words. */
export const SERVICE_SLUGS = ["chercher", "comparer", "commander", "payer", "retirer", "recevoir", "offrir"] as const;

const entries: MediaEntry[] = [
  entry("hero-main", "4/3"),
  entry("hero-left", "4/3"),
  entry("hero-right", "4/3"),
  entry("content-sticky", "4/3"),
  ...SERVICE_SLUGS.flatMap((s) => [entry(`service-${s}-a`, "4/3"), entry(`service-${s}-b`, "4/3")]),
  ...range(6).map((n) => entry(`work-${n}`, "16/10")),
  entry("faq-photo", "4/3"),
];

export const MEDIA: Record<string, MediaEntry> = Object.fromEntries(entries.map((e) => [e.slot, e]));

export function getMedia(slot: string): MediaEntry {
  return MEDIA[slot] ?? { slot, alt: "", ratio: "4/3" };
}
