import { infoMetadata, infoPage, infoStaticParams } from "@/components/docs/InfoPage";

/** Page « legal » pour les liens de Google (docs/PLAN.md §2 bis) : hors de la barre et du pied de page. */
export const dynamicParams = false;
export const generateStaticParams = infoStaticParams;
export const generateMetadata = infoMetadata("legal");
export default infoPage("legal");
