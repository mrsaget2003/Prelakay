import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/marketing/Nav/Nav";
import { Footer } from "@/components/marketing/Footer/Footer";
import { BlogCard } from "@/components/marketing/Blog/BlogCard";
import { getPosts, toCard } from "@/lib/blog";
import { Icon } from "@/components/ui/Icon";
import { hasLocale } from "@/lib/i18n";
import { getLanding } from "@/content";
import { pageMetadata } from "@/lib/seo";
import styles from "./blog.module.css";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const landing = getLanding(lang);
  return pageMetadata({ title: landing.seo.blog.title, description: landing.seo.blog.description, path: "/blog", lang });
}

/**
 * Page /blog (lien « Blog » de la barre). Mêmes cartes que le carrousel de la home, en grille
 * (3 colonnes sur bureau, 2 sur tablette, 1 sur mobile). Sans article publié : état vide.
 */
export default async function BlogPage({ params }: Params) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const landing = getLanding(lang);
  const posts = getPosts(lang).map(toCard);
  const labels = { read: landing.blog.read, draft: landing.blog.draft, views: landing.blog.views, lang };
  return (
    <>
      <Nav content={landing.nav} />
      <main className={styles.blog}>
        <h1 className={styles.title}>{landing.blog.title}</h1>
        <p className={styles.intro}>{landing.blog.intro}</p>
        {landing.blog.frenchOnly && <p className={styles.notice}>{landing.blog.frenchOnly}</p>}
        {posts.length > 0 ? (
          <ul className={styles.grid}>
            {posts.map((post) => (
              <li key={post.slug}>
                <BlogCard post={post} labels={labels} heading="h2" sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" />
              </li>
            ))}
          </ul>
        ) : (
          <>
            <p className={styles.empty}>
              <Icon name="newspaper" className={styles.emptyIcon} />
              {landing.blog.empty}
            </p>
            <Link href={landing.nav.home} className={`${styles.back} hl-solo`}>
              <Icon name="arrowLeft" />
              {landing.blog.back}
            </Link>
          </>
        )}
      </main>
      <Footer content={landing.footer} lang={lang} />
    </>
  );
}
