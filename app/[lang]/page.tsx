import { notFound } from "next/navigation";
import { Nav } from "@/components/marketing/Nav/Nav";
import { Hero } from "@/components/marketing/Hero/Hero";
import { About } from "@/components/marketing/About/About";
import { ServicesList } from "@/components/marketing/ServicesList/ServicesList";
import { WorkScroll } from "@/components/marketing/WorkScroll/WorkScroll";
import { Faq } from "@/components/marketing/Faq/Faq";
import { BlogCarousel } from "@/components/marketing/Blog/BlogCarousel";
import { ContactBand } from "@/components/marketing/ContactBand/ContactBand";
import { Footer } from "@/components/marketing/Footer/Footer";
import { getPosts, toCard } from "@/lib/blog";
import { faqJsonLd, getFaq } from "@/lib/faq";
import { jsonLd } from "@/lib/seo";
import { hasLocale } from "@/lib/i18n";
import { getLanding } from "@/content";

/**
 * Home v3. Hero et navigation : itsasidejob.com ; sections : Sidejob, Motive, Plasma, Sphere
 * (répartition validée, `_fix/DECISIONS-2026-12-21.md` §9). Le journal (#10) n'apparaît que s'il
 * existe au moins un article (brouillons : en développement seulement). Une version par langue
 * (/fr, /en, /kr : lib/i18n.ts).
 */
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const landing = getLanding(lang);
  const posts = getPosts(lang).map(toCard);
  const faqLd = faqJsonLd(lang);
  return (
    <>
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd) }} />}
      <Nav content={landing.nav} />
      <main>
        <Hero content={landing.hero} />
        <About content={landing.content} />
        <ServicesList content={landing.services} />
        <WorkScroll content={landing.work} />
        <Faq faq={getFaq(lang)} />
        {posts.length > 0 && <BlogCarousel posts={posts} content={landing.blog} lang={lang} />}
        <ContactBand content={landing.contact} />
      </main>
      <Footer content={landing.footer} lang={lang} />
    </>
  );
}
