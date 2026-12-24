/**
 * Adresses courtes de www qui renvoient vers les espaces de Prelakay (demande de SAGA, 23 déc. 2026).
 * Adresses à partager (prelakay.com/acheter…), aussi avec la langue (/fr/acheter…). Les pages Acheter,
 * Vendre, Livrer, Support et Légal ont été retirées le 24 déc. 2026 (SAGA) : redirection brute seulement.
 * Redirection temporaire (307) : la destination peut changer sans rester en cache chez les visiteurs. Lu par next.config.ts et par le pied de page.
 */
export const SHORT_LINKS: Record<string, string> = {
  "/acheter": "https://app.prelakay.com",
  "/vendre": "https://vendeurs.prelakay.com",
  "/livrer": "https://partenaires.prelakay.com",
};
