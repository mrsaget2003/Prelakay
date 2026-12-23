import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/marketing/Nav/Nav";
import { Footer } from "@/components/marketing/Footer/Footer";
import { DocLayout } from "@/components/docs/DocLayout";
import { ShareDialog } from "@/components/marketing/Blog/ShareDialog";
import { ViewCount } from "@/components/marketing/Blog/ViewCount";
import { Icon } from "@/components/ui/Icon";
import { getPost, getPosts } from "@/lib/blog";
import { LOCALES, hasLocale, localePath, type Locale } from "@/lib/i18n";
import { getLanding } from "@/content";
import styles from "@/components/docs/Doc.module.css";
import chips from "./chips.module.css";
import { SITE_URL, absoluteUrl, pageMetadata, jsonLd } from "@/lib/seo";

type Params = { params: Promise<{ lang: string; slug: string }> };

/** Pages générées à la construction ; un slug inconnu (ou un brouillon en production) donne la 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => getPosts(lang).map((p) => ({ lang, slug: p.slug })));
}

async function read(params: Params["params"]) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return null;
  const post = getPost(slug, lang);
  return post ? { lang: lang as Locale, post } : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const found = await read(params);
  if (!found) return {};
  const { lang, post } = found;
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    lang,
    // Articles écrits en français : la version /fr est l'adresse canonique.
    frenchOnly: true,
    type: "article",
    publishedTime: post.date,
    image: post.cover ? { url: post.cover, alt: post.coverAlt } : undefined,
    noindex: post.draft,
  });
}

/**
 * Article du journal : même gabarit que les pages légales (réf. Build Australia, demande de SAGA) —
 * colonne collante avec date, titre, puces et sommaire qui suit la lecture ; à droite, chapeau,
 * couverture (si elle existe) et texte MDX (data/blog/md/). Compteur de vues et partage (demande de
 * SAGA, 23 déc. 2026) ; fin d'article : partager, puis un appel vers l'application.
 */
export default async function ArticlePage({ params }: Params) {
  const found = await read(params);
  if (!found) notFound();
  const { lang, post } = found;
  const landing = getLanding(lang);
  const url = absoluteUrl(localePath("fr", `/blog/${post.slug}`));
  const share = {
    url,
    title: post.title,
    cover: post.cover,
    meta: `Prelakay · ${post.minutes} ${landing.doc.minutes}`,
    labels: landing.blog.share,
  };

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: "fr",
    image: absoluteUrl(post.cover ?? "/og-images/og-default.jpg"),
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: url,
  };

  return (
    <>
      {!post.draft && lang === "fr" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />}
      <Nav content={landing.nav} />
      <main>
        <DocLayout
          labels={landing.doc}
          sourceLang={lang === "fr" ? undefined : "fr"}
          notice={landing.blog.frenchOnly}
          back={
            <Link href={landing.blog.base} className={`${styles.back} hl-solo`}>
              <Icon name="arrowLeft" />
              {landing.blog.backToBlog}
            </Link>
          }
          eyebrow={
            <span className={chips.when}>
              <span className={chips.withIcon}>
                <Icon name="calendar" />
                <time dateTime={post.date}>{post.dateLabel}</time>
              </span>
              <span className={chips.withIcon}>
                <Icon name="clock" />
                {post.minutes} {landing.doc.minutes}
              </span>
              <ViewCount slug={post.slug} labels={landing.blog.views} count lang={lang} className={chips.withIcon} />
            </span>
          }
          title={post.title}
          meta={
            <>
              <p className={chips.chips}>
                <span className={`${chips.cat} micro`} data-tone={post.tone}>
                  <span className={chips.dot} aria-hidden="true" />
                  {post.categoryLabel}
                </span>
                {post.topic && <span className={`${chips.topic} micro`}>→ {post.topic}</span>}
                {post.draft && <span className={`${chips.draft} micro`}>{landing.blog.draft}</span>}
              </p>
              <div className={chips.share}>
                <ShareDialog {...share} />
              </div>
            </>
          }
          toc={post.toc}
          lead={
            <div lang={lang === "fr" ? undefined : "fr"}>
              {post.excerpt && <p className={styles.lead}>{post.excerpt}</p>}
              {post.cover && (
                <div className={styles.cover}>
                  <Image src={post.cover} alt={post.coverAlt} fill priority sizes="(max-width: 1023px) 100vw, 680px" />
                </div>
              )}
            </div>
          }
          source={post.body}
        />
      </main>
      <Footer content={landing.footer} lang={lang} />
    </>
  );
}
