import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/marketing/Nav/Nav";
import { Footer } from "@/components/marketing/Footer/Footer";
import { DocLayout } from "@/components/docs/DocLayout";
import { Icon } from "@/components/ui/Icon";
import { LEGAL_DOCS } from "@/lib/legal";
import { getLegalDoc } from "@/lib/legal-docs";
import { formatDate } from "@/lib/blog";
import { LOCALES, hasLocale, type Locale } from "@/lib/i18n";
import { getLanding } from "@/content";
import styles from "@/components/docs/Doc.module.css";
import { pageMetadata } from "@/lib/seo";

/** Description de partage : le premier paragraphe du texte, sans Markdown, coupé vers 155 caractères. */
function summary(md: string, title: string): string {
  const para = md
    .split(/\r?\n\s*\r?\n/)
    .map((b) => b.trim())
    .find((b) => b && !/^(#|>|\||-|\*|\d+\.)/.test(b));
  const text = (para ?? "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return `${title} de Prelakay.`;
  return text.length <= 155 ? text : `${text.slice(0, 152).replace(/\s+\S*$/, "")}…`;
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => LEGAL_DOCS.map((d) => ({ lang, slug: d.slug })));
}

async function read(params: Params["params"]) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return null;
  const doc = getLegalDoc(slug);
  return doc ? { lang: lang as Locale, doc } : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const found = await read(params);
  if (!found) return {};
  const { lang, doc } = found;
  // Textes juridiques en français seulement : la version /fr est l'adresse canonique.
  return pageMetadata({ title: doc.title, description: summary(doc.body, doc.title), path: `/legal/${doc.slug}`, lang, frenchOnly: true });
}

/**
 * Pages légales (Sprint 5 #8, réf. Build Australia) : textes de l'application recopiés dans data/legal/
 * (CLAUDE.md règle 8, synchronisés à la main, une seule version : le français), sommaire qui suit la
 * lecture, impression propre. Sur /en et /kr, l'interface est traduite et un bandeau dit que le texte
 * juridique reste en français.
 */
export default async function LegalPage({ params }: Params) {
  const found = await read(params);
  if (!found) notFound();
  const { lang, doc } = found;
  const landing = getLanding(lang);
  const updated = doc.updated ? `${landing.legal.updated} ${formatDate(doc.updated, lang)}` : landing.legal.updated;

  return (
    <>
      <Nav content={landing.nav} />
      <main>
        <DocLayout
          labels={landing.doc}
          sourceLang={lang === "fr" ? undefined : "fr"}
          notice={landing.legal.frenchOnly}
          back={
            <Link href={landing.nav.home} className={`${styles.back} hl-solo`}>
              <Icon name="arrowLeft" />
              {landing.legal.back}
            </Link>
          }
          eyebrow={doc.updated ? updated : "\u00a0"}
          title={doc.title}
          toc={doc.toc}
          source={doc.body}
          format="md"
          after={<p className={styles.after}>{landing.legal.source}</p>}
        />
      </main>
      <Footer content={landing.footer} lang={lang} />
    </>
  );
}
