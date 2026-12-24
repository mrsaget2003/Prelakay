import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/marketing/Nav/Nav";
import { Footer } from "@/components/marketing/Footer/Footer";
import { PillCTA } from "@/components/marketing/shared/PillCTA";
import { DocLayout } from "@/components/docs/DocLayout";
import { Icon } from "@/components/ui/Icon";
import { getLanding } from "@/content";
import { getInfoPage, type InfoPageId } from "@/lib/pages";
import { LOCALES, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/docs/Doc.module.css";
import own from "./InfoPage.module.css";

/**
 * Pages Acheter, Vendre, Livrer, Support et Légal (docs/PLAN.md §2 bis) : gabarit des pages légales
 * (titre et sommaire à gauche, texte à droite), puis le bouton vers l'espace concerné de Prelakay.
 * Chaque route (app/[lang]/<page>/page.tsx) ne fait que brancher ces trois fonctions.
 */
type Params = { params: Promise<{ lang: string }> };

export const infoStaticParams = () => LOCALES.map((lang) => ({ lang }));

export function infoMetadata(id: InfoPageId) {
  return async function generateMetadata({ params }: Params): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    const page = getInfoPage(id, lang);
    return pageMetadata({ title: page.title, description: page.description, path: `/${id}`, lang });
  };
}

export function infoPage(id: InfoPageId) {
  return async function InfoPageRoute({ params }: Params) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const landing = getLanding(lang);
    const page = getInfoPage(id, lang);
    return (
      <>
        <Nav content={landing.nav} />
        <main>
          <DocLayout
            labels={landing.doc}
            back={
              <Link href={landing.nav.home} className={`${styles.back} hl-solo`}>
                <Icon name="arrowLeft" />
                {landing.legal.back}
              </Link>
            }
            eyebrow={page.eyebrow}
            title={page.title}
            toc={page.toc}
            source={page.source}
            format="md"
            after={
              page.actions.length > 0 ? (
                <div className={own.actions}>
                  {page.actions.map((a) => (
                    <PillCTA key={a.href} href={a.href}>
                      {a.label}
                    </PillCTA>
                  ))}
                </div>
              ) : undefined
            }
          />
        </main>
        <Footer content={landing.footer} lang={lang} />
      </>
    );
  };
}
