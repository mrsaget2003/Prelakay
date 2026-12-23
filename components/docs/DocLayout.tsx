import type { ComponentProps, ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import type { TocItem } from "@/lib/toc";
import { DocToc } from "./DocToc";
import { HeadingLink } from "./HeadingLink";
import styles from "./Doc.module.css";

type Props = {
  /** Ligne micro au-dessus du titre (« Mis à jour le … », date d'un article). */
  eyebrow: ReactNode;
  title: string;
  /** Sous le titre, dans la colonne collante (puces d'un article…). */
  meta?: ReactNode;
  /** Au-dessus du titre (lien de retour). */
  back?: ReactNode;
  toc: TocItem[];
  /** Avant le texte, dans la colonne de lecture (chapeau, couverture). */
  lead?: ReactNode;
  source: string;
  format?: "md" | "mdx";
  /** Après le texte (appel à l'action). */
  after?: ReactNode;
  /** Textes de l'interface dans la langue de la page (content › doc). */
  labels: DocLabels;
  /** Langue du texte quand elle diffère de celle de la page (articles et textes légaux en français). */
  sourceLang?: string;
  /** Bandeau au-dessus du texte (« Cet article est écrit en français »). */
  notice?: string;
};

export type DocLabels = { toc: string; anchor: string; copied: string };

/** Liens du texte : les adresses externes s'ouvrent dans un nouvel onglet. */
function MdxLink({ href = "", children, ...rest }: ComponentProps<"a">) {
  const external = /^https?:\/\//.test(href);
  return (
    <a href={href} {...rest} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
      {children}
    </a>
  );
}

/** Titre de section avec son lien d'ancre (copie de l'adresse au clic). */
function makeH2(labels: DocLabels) {
  return function H2({ id, children }: ComponentProps<"h2">) {
    return (
      <h2 id={id} className={styles.h2}>
        {id && <HeadingLink id={id} label={labels.anchor} copied={labels.copied} />}
        {children}
      </h2>
    );
  };
}

/**
 * Gabarit des pages de lecture (réf. Build Australia, Sprint 5 #8) : à gauche (≈ 25 %, collante), date,
 * titre Fraunces et sommaire qui suit la lecture ; à droite (à ≈ 33 %, 680 px au plus), le texte, sections
 * séparées par un filet. Sert aux pages légales et aux articles du blog. Texte Markdown (pages légales,
 * copiées de l'application) ou MDX (articles). Mobile : une colonne, sommaire dans un bouton collant.
 */
export function DocLayout({ eyebrow, title, meta, back, toc, lead, source, format = "mdx", after, labels, sourceLang, notice }: Props) {
  return (
    <div className={styles.doc}>
      <aside className={styles.aside}>
        <div className={styles.sticky}>
          {back}
          <p className={`${styles.eyebrow} micro`}>{eyebrow}</p>
          <h1 className={styles.title} lang={sourceLang}>{title}</h1>
          {meta}
          <DocToc items={toc} label={labels.toc} />
        </div>
      </aside>
      <div className={styles.main}>
        {notice && <p className={styles.notice}>{notice}</p>}
        {lead}
        <div className={styles.prose} lang={sourceLang}>
          <MDXRemote
            source={source}
            components={{ a: MdxLink, h2: makeH2(labels) }}
            options={{ mdxOptions: { format, remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
          />
        </div>
        {after}
      </div>
    </div>
  );
}
