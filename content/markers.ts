/** Marqueurs de contenu non définitif (master §2). Listés par `npm run a-fournir`. */
export const MARKERS = ["[COPY À VALIDER]", "[À CONFIRMER]", "[TEXTE JURIDIQUE À FOURNIR]"] as const;

const MARKER_RE = /\s*\[(?:COPY À VALIDER|À CONFIRMER|TEXTE JURIDIQUE À FOURNIR)\]\s*/g;

/**
 * Retire les marqueurs pour l'affichage : ils vivent dans la source et dans le rapport, pas à l'écran.
 * Un texte sans marqueur reste tel quel : ses espaces de bord comptent (« accueil » + « ou cherchez… »).
 */
export function stripMarkers(s: string): string {
  if (!s.includes("[")) return s;
  const out = s.replace(MARKER_RE, " ").replace(/\s{2,}/g, " ");
  // Garde l'espace de fin voulu (texte suivi d'un lien) ; retire celui laissé par un marqueur en tête.
  return /\s$/.test(s.replace(MARKER_RE, "")) ? out.trimStart() : out.trim();
}

type Deep<T> = T extends string ? string : T extends readonly (infer U)[] ? Deep<U>[] : T extends object ? { [K in keyof T]: Deep<T[K]> } : T;

/** Nettoie récursivement un objet de contenu. */
export function cleanContent<T>(value: T): Deep<T> {
  if (typeof value === "string") return stripMarkers(value) as Deep<T>;
  if (Array.isArray(value)) return value.map(cleanContent) as Deep<T>;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cleanContent(v)])) as Deep<T>;
  }
  return value as Deep<T>;
}
