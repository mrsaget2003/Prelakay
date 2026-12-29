import type { BlogCategory } from "@/lib/blog";
import type { UiIconName } from "@/lib/iconly";

/** Icône de chaque catégorie (tags et suggestions de /blog). */
export const TAG_ICONS: Record<BlogCategory, UiIconName> = { guide: "guide", actualites: "newspaper", boutiques: "store", vendeurs: "seller" };
