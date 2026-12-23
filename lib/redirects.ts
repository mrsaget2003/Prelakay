/**
 * Adresses courtes de www qui renvoient vers les espaces de Prelakay (demande de SAGA, 23 déc. 2026).
 * Elles donnent à Google des liens « Acheter », « Vendre », « Livrer » sur www.prelakay.com.
 * Redirection temporaire (307) : Google garde l'adresse de www dans ses résultats et la destination
 * peut changer sans rester en cache chez les visiteurs. Lu par next.config.ts et par le pied de page.
 */
export const SHORT_LINKS: Record<string, string> = {
  "/acheter": "https://app.prelakay.com",
  "/vendre": "https://vendeurs.prelakay.com",
  "/livrer": "https://partenaires.prelakay.com",
};
