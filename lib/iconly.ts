/**
 * Jeu Iconly duotone (29 déc. 2026) : nom de l'icône → fichier de public/icons/ui/ (copie des seuls
 * dessins utilisés, pris dans le pack, rangé hors du dépôt : ../_retires-2026-12-29/Prelakay/public/illustrations/iconly/, variante bold-duotone). Le dessin sert de
 * masque : la couleur vient de la marque (--icon-fill), pas du fichier. Une icône absente d'ici
 * retombe sur Font Awesome (lib/icons.ts), gardé entier.
 */
import type { IconName } from "@/lib/icons";

export const ICONLY = {
  eye: "eye",
  share: "share",
  xmark: "close-circle",
  globe: "global",
  copy: "copy",
  checkSimple: "check-read",
  arrowLeft: "arrow-left",
  arrowRight: "arrow-right",
  arrowUp: "arrow-up",
  chevronDown: "alt-arrow-down",
  list: "list",
  link: "link",
  calendar: "calendar",
  clock: "clock-circle",
  bagShopping: "bag-4",
  store: "shop",
  motorcycle: "scooter",
  search: "magnifer",
  envelope: "letter",
  newspaper: "document-text",
  // Sans équivalent dans lib/icons.ts
  sortNewest: "sort-from-top-to-bottom",
  sortOldest: "sort-from-bottom-to-top",
  pin: "pin",
  tagAll: "widget",
  guide: "notebook",
  seller: "tag-price",
} as const satisfies Record<string, string>;

export type UiIconName = IconName | keyof typeof ICONLY;
