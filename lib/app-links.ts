/** Magasins d'applications (data/app.json) et réseaux (data/social.json) de la landing. */
import app from "@/data/app.json";
import social from "@/data/social.json";

const safe = (v?: string | null) => (/^https?:\/\//i.test((v ?? "").trim()) ? (v as string).trim() : undefined);

export type StoreKey = "android" | "ios";

/** URL du magasin si le bouton est actif (on + lien valide), sinon undefined (bouton « À venir »). */
export function storeUrl(key: StoreKey): string | undefined {
  const s = (app.stores as Record<string, { on?: boolean; url?: string }>)[key];
  return s?.on ? safe(s.url) : undefined;
}

export type Social = { network: string; label: string; image: string; url?: string };

/**
 * Réseaux du pied de page (« Suivre ») : nom et icône requis (une image de public/images/social/).
 * Sans lien valide, le réseau reste affiché, grisé avec « bientôt » (ex. la chaîne WhatsApp).
 */
export const SOCIALS: Social[] = (social.socials as { network?: string; label?: string; image?: string; url?: string }[])
  .map((s) => ({
    network: (s.network ?? "").trim().toLowerCase(),
    label: (s.label ?? "").trim(),
    image: /^\/images\/social\/[\w-]+\.(png|webp|svg)$/i.test((s.image ?? "").trim()) ? (s.image as string).trim() : "",
    url: safe(s.url),
  }))
  .filter((s) => Boolean(s.network && s.label && s.image));
