/**
 * Adresses courtes de www qui renvoient vers les espaces de Prelakay (demande de SAGA, 23 déc. 2026).
 * Adresses à partager (prelakay.com/acheter…). Une redirection ne donne pas de lien sous le résultat
 * Google : ce rôle revient aux pages /fr/acheter, /fr/vendre, /fr/livrer (lib/pages.ts, PLAN.md §2 bis).
 * Redirection temporaire (307) : la destination peut changer sans rester en cache chez les visiteurs. Lu par next.config.ts et par le pied de page.
 */
export const SHORT_LINKS: Record<string, string> = {
  "/acheter": "https://app.prelakay.com",
  "/vendre": "https://vendeurs.prelakay.com",
  "/livrer": "https://partenaires.prelakay.com",
};
