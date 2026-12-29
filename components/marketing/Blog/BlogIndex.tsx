"use client";

import { useRef, useState, type MouseEvent } from "react";
import type { BlogCardData, BlogCategory } from "@/lib/blog";
import type { LandingContent } from "@/content/landing.fr";
import type { UiIconName } from "@/lib/iconly";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import { Icon } from "@/components/ui/Icon";
import { BlogCard } from "./BlogCard";
import styles from "./BlogIndex.module.css";

type Props = {
  /** Du plus récent au plus ancien (getPosts). */
  posts: BlogCardData[];
  labels: { read: string; draft: string; views: { one: string; other: string }; lang: string };
  text: LandingContent["blog"]["index"];
};

const TAG_ICONS: Record<BlogCategory, UiIconName> = { guide: "guide", actualites: "newspaper", boutiques: "store", vendeurs: "seller" };

/** Compare sans majuscules, accents ni espaces insécables. */
const plain = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/’/g, "'")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .trim();

/**
 * Page /blog (réf. blogs.bing.com, 29 déc. 2026) : recherche, tri par date, tags (les catégories qui ont
 * un article) et bouton d'abonnement ; puis l'article épinglé (`epingle` dans blog.json, sinon le premier
 * du tri) à la une et les autres en cartes encadrées. Sans JavaScript : tous les articles, et le bouton
 * mène quand même au formulaire de la lettre (#lettre, pied de page).
 */
export function BlogIndex({ posts, labels, text }: Props) {
  const [tag, setTag] = useState<BlogCategory | null>(null);
  const [oldest, setOldest] = useState(false);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const { scrollTo } = useSmoothScroll();

  const tags = [...new Map(posts.map((p) => [p.category, p.categoryLabel]))];
  const words = plain(query).split(" ").filter(Boolean);
  const found = posts.filter((p) => {
    if (tag && p.category !== tag) return false;
    const haystack = plain(`${p.title} ${p.excerpt} ${p.categoryLabel} ${p.topic}`);
    return words.every((w) => haystack.includes(w));
  });
  if (oldest) found.reverse();
  const first = found.find((p) => p.pinned) ?? found[0];
  const rest = found.filter((p) => p !== first);

  const clear = () => {
    setQuery("");
    input.current?.focus();
  };

  const toNewsletter = (e: MouseEvent<HTMLAnchorElement>) => {
    const box = document.getElementById("lettre");
    if (!box) return;
    e.preventDefault();
    scrollTo(box, { offset: -120 });
    box.querySelector<HTMLInputElement>('input[type="email"]')?.focus({ preventScroll: true });
  };

  return (
    <div className={styles.index}>
      <div className={styles.bar}>
        <div className={styles.search} role="search">
          <Icon name="search" className={styles.searchIcon} />
          <input
            ref={input}
            type="search"
            className={styles.input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={text.search}
            aria-label={text.search}
            autoComplete="off"
            enterKeyHint="search"
          />
          {query && (
            <button type="button" className={styles.clear} onClick={clear} aria-label={text.clear}>
              <Icon name="xmark" />
            </button>
          )}
        </div>
        <div className={styles.sort} role="group" aria-label={text.sort}>
          <button type="button" className={styles.option} aria-pressed={!oldest} onClick={() => setOldest(false)}>
            <Icon name="sortNewest" />
            {text.newest}
          </button>
          <button type="button" className={styles.option} aria-pressed={oldest} onClick={() => setOldest(true)}>
            <Icon name="sortOldest" />
            {text.oldest}
          </button>
        </div>
      </div>

      <div className={styles.bar}>
        {tags.length > 1 && (
          <div className={styles.tags} role="group" aria-label={text.filter}>
            <button type="button" className={styles.tag} aria-pressed={tag === null} onClick={() => setTag(null)}>
              <Icon name="tagAll" />
              {text.all}
            </button>
            {tags.map(([id, label]) => (
              <button key={id} type="button" className={styles.tag} aria-pressed={tag === id} onClick={() => setTag(id)}>
                <Icon name={TAG_ICONS[id]} />
                {label}
              </button>
            ))}
          </div>
        )}
        <a href="#lettre" className={styles.subscribe} onClick={toNewsletter}>
          <Icon name="envelope" />
          {text.subscribe}
        </a>
      </div>

      {/* Lecteurs d'écran : le nombre d'articles après une recherche ou un tag. */}
      <p className="sr-only" role="status">
        {(query || tag) && (first ? `${found.length} ${found.length > 1 ? text.count.other : text.count.one}` : text.none)}
      </p>

      {first ? (
        <BlogCard
          key={first.slug}
          post={first}
          labels={labels}
          heading="h2"
          variant="feature"
          pinnedLabel={first.pinned ? text.pinned : undefined}
          sizes="(max-width: 1023px) 100vw, 62vw"
        />
      ) : (
        <div className={styles.none}>
          <p>{text.none}</p>
          <button
            type="button"
            className={styles.subscribe}
            onClick={() => {
              setTag(null);
              clear();
            }}
          >
            {text.reset}
          </button>
        </div>
      )}

      {rest.length > 0 && (
        <ul className={styles.grid} data-count={rest.length}>
          {rest.map((post) => (
            <li key={post.slug}>
              <BlogCard
                post={post}
                labels={labels}
                heading="h2"
                variant={rest.length === 1 ? "wide" : "framed"}
                sizes={rest.length > 2 ? "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" : "(max-width: 767px) 100vw, 50vw"}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
