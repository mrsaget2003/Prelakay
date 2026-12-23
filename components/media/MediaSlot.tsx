import Image from "next/image";
import { getMedia } from "@/lib/media";
import { stripMarkers } from "@/content/markers";
import styles from "./MediaSlot.module.css";

type Props = {
  slot: string;
  className?: string;
  /** `sizes` de next/image (ex. "31vw"). */
  sizes?: string;
  priority?: boolean;
  /** Masque le nom du slot (petites vignettes). */
  quiet?: boolean;
};

/**
 * Image d'un slot du registre, ratio fixé (aucun saut de mise en page).
 * Sans `src` : placeholder neutre avec le nom du slot.
 */
export function MediaSlot({ slot, className, sizes = "100vw", priority, quiet }: Props) {
  const media = getMedia(slot);
  const style = { aspectRatio: media.ratio.replace("/", " / ") };

  return (
    <div className={[styles.slot, className].filter(Boolean).join(" ")} style={style} data-slot={slot}>
      {media.src ? (
        <Image src={media.src} alt={stripMarkers(media.alt)} fill sizes={sizes} priority={priority} className={styles.img} />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={stripMarkers(media.alt) || slot}>
          {!quiet && <span className={styles.name}>{slot}</span>}
        </div>
      )}
    </div>
  );
}
