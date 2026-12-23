import { Fragment } from "react";

/**
 * Rend cliquables, dans un texte venu de data/ (FAQ…), les adresses qu'on y écrit en clair :
 * un sous-domaine Prelakay (app.prelakay.com, vendeurs.prelakay.com, partenaires.prelakay.com…),
 * une URL complète (https://…) et une adresse e-mail. Le texte affiché ne change pas.
 * Seuls les domaines prelakay.com sont reconnus sans « https:// » : un autre nom de domaine écrit
 * en clair reste du texte (on ne fabrique pas de lien vers un site qu'on ne contrôle pas).
 */
const TOKEN =
  /(https?:\/\/[^\s<>"«»]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\b(?:[a-z0-9-]+\.)*prelakay\.com(?:\/[^\s<>"«»]*)?)/gi;

/** Ponctuation de fin de phrase collée à une adresse : elle reste dans le texte, pas dans le lien. */
const TRAILING = /[.,;:!?)\u00a0\u202f]+$/;

function hrefFor(token: string): string {
  if (/^https?:\/\//i.test(token)) return token;
  if (token.includes("@")) return `mailto:${token}`;
  return `https://${token}`;
}

export function Linkify({ text, className }: { text: string; className?: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    const raw = m[0];
    const token = raw.replace(TRAILING, "");
    if (!token) continue;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <a key={start} href={hrefFor(token)} className={className}>
        {token}
      </a>,
    );
    last = start + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}
