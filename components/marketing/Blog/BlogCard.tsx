import Image from "next/image";
import Link from "next/link";
import type { BlogCardData } from "@/lib/blog";
import { Icon } from "@/components/ui/Icon";
import { ViewCount } from "./ViewCount";
import styles from "./BlogCard.module.css";

type Props = {
  post: BlogCardData;
  labels: { read: string; draft: string; views: { one: string; other: string }; lang: string };
  /** h3 dans le carrousel de la home (sous un h2), h2 sur /blog (sous le h1). */
  heading?: "h2" | "h3";
  sizes?: string;
  /** plain : carrousel de la home. framed, wide, feature : cartes encadrées de /blog (feature = à la une). */
  variant?: "plain" | "framed" | "wide" | "feature";
  /** Mention « Épinglé » (article à la une choisi dans blog.json). */
  pinnedLabel?: string;
  /** Image chargée en priorité (la première à l’écran). */
  preload?: boolean;
};

/**
 * Carte d'article (réf. motiveone.com « Our Locations », Sprint 4 #10) : image 16:10, puce catégorie
 * pleine + puce sujet floutée en haut à gauche ; date, titre Fraunces (2 lignes), extrait (3 lignes).
 * Survol souris (et focus clavier) : l'image se floute et s'assombrit, « Lire l'article ↗ » monte au
 * centre ; les puces restent nettes. Sans couverture : matière mesh Lagon.
 */
export function BlogCard({ post, labels, heading: H = "h3", sizes = "(max-width: 767px) 87vw, 25vw", variant = "plain", pinnedLabel, preload }: Props) {
  return (
    <article className={variant === "plain" ? styles.card : `${styles.card} ${styles[variant]}`}>
      <Link href={post.href} className={styles.link} data-cursor="link" draggable={false}>
        <div className={styles.media}>
          {post.cover ? (
            <Image src={post.cover} alt={post.coverAlt} fill sizes={sizes} className={styles.photo} draggable={false} preload={preload} />
          ) : (
            <span className={`${styles.photo} ${styles.mesh}`} aria-hidden="true" />
          )}
          <span className={styles.veil} aria-hidden="true" />
          <span className={styles.read} aria-hidden="true">
            {labels.read} ↗
          </span>
          <span className={styles.chips}>
            <span className={`${styles.cat} micro`} data-tone={post.tone}>
              <span className={styles.dot} aria-hidden="true" />
              {post.categoryLabel}
            </span>
            {post.topic && (
              <span className={`${styles.topic} micro`}>
                <span aria-hidden="true">→</span> {post.topic}
              </span>
            )}
          </span>
          {post.draft && <span className={`${styles.draft} micro`}>{labels.draft}</span>}
        </div>
        <div className={styles.body}>
          {pinnedLabel && (
            <p className={`${styles.pinned} micro`}>
              <Icon name="pin" />
              {pinnedLabel}
            </p>
          )}
          <p className={`${styles.date} micro`}>
            <Icon name="calendar" />
            <time dateTime={post.date}>{post.dateLabel}</time>
            <span aria-hidden="true">·</span>
            <span>{post.minutes} min</span>
            <ViewCount slug={post.slug} labels={labels.views} lang={labels.lang} className={styles.views} />
          </p>
          {/* Articles écrits en français : sur /en et /kr, le titre et l’extrait le disent aux lecteurs d’écran. */}
          <H className={styles.title} lang={labels.lang === "fr" ? undefined : "fr"}>
            {post.title}
          </H>
          {post.excerpt && (
            <p className={styles.excerpt} lang={labels.lang === "fr" ? undefined : "fr"}>
              {post.excerpt}
            </p>
          )}
          {variant === "feature" && (
            <span className={styles.cta} aria-hidden="true">
              {labels.read}
              <Icon name="arrowRight" />
            </span>
          )}
        </div>
      </Link>
    </article>
  );
}
