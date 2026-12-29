import { ICONLY, type UiIconName } from "@/lib/iconly";
import { BRAND_ICONS, ICONS } from "@/lib/icons";

type Props = { className?: string; title?: string } & ({ name: UiIconName; brand?: never } | { brand: string; name?: never });

/**
 * Icône à la taille du texte (1em) : Iconly duotone posée en masque (lib/iconly.ts), sinon tracé
 * Font Awesome (lib/icons.ts, dont les logos de marques). Couleur du texte, ou --icon-fill.
 * Décorative par défaut (aria-hidden) ; avec `title`, elle est lue par les lecteurs d'écran.
 */
export function Icon({ name, brand, className, title }: Props) {
  const file = name ? (ICONLY as Partial<Record<UiIconName, string>>)[name] : undefined;
  if (file) {
    const mask = `url(/icons/ui/${file}.svg)`;
    return (
      <span
        className={["icon", "icon-mask", className].filter(Boolean).join(" ")}
        style={{ maskImage: mask, WebkitMaskImage: mask }}
        aria-hidden={title ? undefined : true}
        role={title ? "img" : undefined}
        aria-label={title}
      />
    );
  }
  const def = brand ? BRAND_ICONS[brand] : name && name in ICONS ? ICONS[name as keyof typeof ICONS] : undefined;
  if (!def) return null;
  return (
    <svg
      viewBox={`0 0 ${def.w} ${def.h}`}
      className={["icon", className].filter(Boolean).join(" ")}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
    >
      {title && <title>{title}</title>}
      <path d={def.d} fill="currentColor" />
    </svg>
  );
}
