/** Réglages de la bande « passez à l'action » : data/images/take-action.json. */
import raw from "@/data/images/take-action.json";
import { assetUrl, hasAsset } from "@/lib/media";

type Raw = { image?: string | null; alt?: string; couleurTexte?: string; voile?: number; couleurVoile?: string };
const data = raw as Raw;

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const color = (v: unknown, fallback: string) => (typeof v === "string" && HEX.test(v.trim()) ? v.trim() : fallback);

const veil = Math.max(-0.8, Math.min(0.8, Number(data.voile) || 0));

export const TAKE_ACTION = {
  // Le chemin est écrit d'avance : la photo ne s'affiche qu'une fois le fichier déposé.
  image: typeof data.image === "string" && data.image.trim() && hasAsset(data.image.trim()) ? assetUrl(data.image.trim()) : undefined,
  // Photo de fond sous le titre : tant que sa description porte un marqueur, elle est traitée comme décorative
  // (alt vide) plutôt que de faire lire « [COPY À VALIDER] texte alternatif ».
  alt: typeof data.alt === "string" && !data.alt.includes("[") ? data.alt.trim() : "",
  textColor: color(data.couleurTexte, "#fffaf7"),
  /** Voile : couleur et opacité ; négatif = voile blanc cassé qui éclaircit. */
  veilColor: veil < 0 ? "#fffaf7" : color(data.couleurVoile, "#0b0c10"),
  veilOpacity: Math.abs(veil),
};
