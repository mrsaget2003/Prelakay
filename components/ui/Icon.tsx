import { BRAND_ICONS, ICONS, type IconName } from "@/lib/icons";

type Props = { className?: string; title?: string } & ({ name: IconName; brand?: never } | { brand: string; name?: never });

/**
 * Icône Font Awesome pleine (lib/icons.ts), à la taille du texte (1em) et à sa couleur.
 * Décorative par défaut (aria-hidden) ; avec `title`, elle est lue par les lecteurs d'écran.
 */
export function Icon({ name, brand, className, title }: Props) {
  const def = brand ? BRAND_ICONS[brand] : name ? ICONS[name] : undefined;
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
