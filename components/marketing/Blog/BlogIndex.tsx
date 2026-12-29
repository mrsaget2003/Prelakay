"use client";

import { useDeferredValue, useMemo, useRef, useState, type MouseEvent } from "react";
import type { BlogCategory, BlogSearchData } from "@/lib/blog";
import { buildIndex, queryWords, searchPosts } from "@/lib/blog-search";
import type { LandingContent } from "@/content/landing.fr";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import { Icon } from "@/components/ui/Icon";
import { BlogCard } from "./BlogCard";
import { BlogSearch } from "./BlogSearch";
import { FeaturedCarousel } from "./FeaturedCarousel";
import { TAG_ICONS } from "./tagIcons";
import styles from "./BlogIndex.module.css";

type Props = {
  /** Du plus récent au plus ancien (getPosts). */
  posts: BlogSearchData[];
  labels: { read: string; draft: string; views: { one: string; other: string }; lang: string };
  text: LandingContent["blog"]["index"];
  nav: { prev: string; next: string };
};

/**
 * Page /blog (réf. blogs.bing.com, 29 déc. 2026) : recherche avec suggestions, tri par date, tags (les
 * catégories qui ont un article) et bouton d'abonnement ; puis la une et les autres articles en cartes.
 * À la une : l'article épinglé (`epingle` dans blog.json), un carrousel s'il y en a plusieurs, sinon le
 * premier du tri. Pendant une recherche, c'est le plus pertinent ; choisir un tri reclasse par date.
 * Sans JavaScript : tous les articles, et le bouton mène quand même au formulaire de la lettre (#lettre).
 */
export function BlogIndex({ posts, labels, text, nav }: Props) {
  const [tag, setTag] = useState<BlogCategory | null>(null);
  /** null : par pertinence pendant une recherche, sinon du plus récent au plus ancien. */
  const [sort, setSort] = useState<"newest" | "oldest" | null>(null);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const { scrollTo } = useSmoothScroll();

  const tags = [...new Map(posts.map((p) => [p.category, p.categoryLabel]))];
  const index = useMemo(() => buildIndex(posts), [posts]);
  const deferred = useDeferredValue(query);
  const searching = queryWords(deferred).length > 0;
  const result = useMemo(() => searchPosts(index, deferred), [index, deferred]);
  let found = result.posts.filter((p) => !tag || p.category === tag);
  if (sort) found = posts.filter((p) => found.includes(p));
  if (sort === "oldest") found.reverse();
  const pinned = searching ? [] : found.filter((p) => p.pinned);
  const featured = pinned.length ? pinned : found.slice(0, 1);
  const rest = found.filter((p) => !featured.includes(p));

  const search = (text: string) => {
    setQuery(text);
    if (!text) setSort(null);
  };

  const clear = () => {
    search("");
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
        <BlogSearch
          input={input}
          index={index}
          query={query}
          onQuery={search}
          onTag={(id) => {
            setTag(id);
            search("");
          }}
          onClear={clear}
          text={text}
          french={labels.lang === "fr"}
        />
        <div className={styles.sort} role="group" aria-label={text.sort}>
          <button type="button" className={styles.option} aria-pressed={sort === "newest" || (!sort && !searching)} onClick={() => setSort("newest")}>
            <Icon name="sortNewest" />
            {text.newest}
          </button>
          <button type="button" className={styles.option} aria-pressed={sort === "oldest"} onClick={() => setSort("oldest")}>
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
        {(searching || tag) && (found.length ? `${found.length} ${found.length > 1 ? text.count.other : text.count.one}` : text.none)}
      </p>

      {result.close && found.length > 0 && <p className={styles.close}>{text.close}</p>}

      {featured.length > 1 ? (
        <FeaturedCarousel key={featured.map((p) => p.slug).join()} posts={featured} labels={labels} pinnedLabel={text.pinned} title={text.featured} nav={nav} />
      ) : featured.length === 1 ? (
        <BlogCard
          key={featured[0].slug}
          post={featured[0]}
          labels={labels}
          heading="h2"
          variant="feature"
          pinnedLabel={featured[0].pinned ? text.pinned : undefined}
          sizes="(max-width: 1023px) 100vw, 62vw"
          preload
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
