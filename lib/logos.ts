/**
 * Logos des boutiques (section #boutiques), pilotés par data/images/logo-reveal.json.
 * Fichiers dans public/images/assets/logo-reveal/ ; mode d'emploi : data/images/LISEZMOI.md.
 */
import data from "@/data/images/logo-reveal.json";
import { assetUrl } from "@/lib/media";

/** couleur (par défaut) : le logo tel quel, couleurs d'origine.
 *  silhouette : PNG/SVG à fond transparent, réduit à sa forme (noire, ou blanche sur fond sombre).
 *  gris : logo à fond plein, passé en noir et blanc, le blanc fondu dans la page. */
export type LogoTreatment = "couleur" | "silhouette" | "gris";

/** plein : l'image (avec son propre fond) remplit toute la tuile.
 *  centre : le logo est posé au centre avec une marge, proportions gardées (jamais déformé ni rogné). */
export type LogoFit = "plein" | "centre";

/** href : lien facultatif ouvert dans un nouvel onglet au clic (http(s) seulement). */
export type StoreLogo = { src: string; name: string; href?: string; treatment: LogoTreatment; fit: LogoFit };

type Raw = { fichier?: string; nom?: string; lien?: string | null; traitement?: string | null; cadrage?: string | null };

const TREATMENTS: LogoTreatment[] = ["couleur", "silhouette", "gris"];

/** Sans « cadrage » : un JPEG n'a pas de transparence (il a son fond), il remplit la tuile ; le reste est centré. */
const fitOf = (l: Raw & { fichier: string }): LogoFit =>
  l.cadrage === "plein" || l.cadrage === "centre" ? l.cadrage : /\.jpe?g$/i.test(l.fichier.trim()) ? "plein" : "centre";

const safeLink = (v?: string | null) => {
  const t = (v ?? "").trim();
  return /^https?:\/\//i.test(t) ? t : undefined;
};

export const STORE_LOGOS: StoreLogo[] = (data.logos as Raw[])
  .filter((l): l is Raw & { fichier: string } => typeof l.fichier === "string" && l.fichier.trim() !== "")
  .map((l) => ({
    src: assetUrl(`logo-reveal/${l.fichier.trim()}`),
    name: (l.nom ?? "").trim(),
    href: safeLink(l.lien),
    treatment: TREATMENTS.includes(l.traitement as LogoTreatment) ? (l.traitement as LogoTreatment) : "couleur",
    fit: fitOf(l),
  }));

type RawPartner = { infobulle?: string; email?: string; sujet?: string; message?: string };
const partner = ((data as { partenaire?: RawPartner }).partenaire ?? {}) as RawPartner;
const partnerEmail = (partner.email ?? "").trim();

/**
 * Tuile « + » après les logos : « Devenir partenaire » ; le clic ouvre un e-mail déjà adressé
 * (partenaires@prelakay.com), avec le sujet et le message pré-remplis. Sans adresse valide : pas de tuile.
 */
export const PARTNER_CARD: { label: string; email: string; href: string } | null = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(partnerEmail)
  ? {
      label: (partner.infobulle ?? "").trim() || "Devenir partenaire",
      email: partnerEmail,
      href:
        `mailto:${partnerEmail}?subject=${encodeURIComponent((partner.sujet ?? "").trim() || "Partenariat")}` +
        ((partner.message ?? "").trim() ? `&body=${encodeURIComponent((partner.message as string).replace(/\r?\n/g, "\r\n"))}` : ""),
    }
  : null;
