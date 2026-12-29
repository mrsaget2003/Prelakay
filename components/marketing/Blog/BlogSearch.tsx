"use client";

import { useRouter } from "next/navigation";
import { useDeferredValue, useId, useMemo, useState, type KeyboardEvent, type RefObject } from "react";
import type { BlogCategory } from "@/lib/blog";
import { plain, queryWords, suggest, type buildIndex, type Suggestion } from "@/lib/blog-search";
import type { LandingContent } from "@/content/landing.fr";
import type { UiIconName } from "@/lib/iconly";
import { Icon } from "@/components/ui/Icon";
import { TAG_ICONS } from "./tagIcons";
import styles from "./BlogSearch.module.css";

type Props = {
  input: RefObject<HTMLInputElement | null>;
  index: ReturnType<typeof buildIndex>;
  query: string;
  onQuery: (query: string) => void;
  onTag: (tag: BlogCategory) => void;
  onClear: () => void;
  text: LandingContent["blog"]["index"];
  /** Page en français : sinon les titres d'articles sont annoncés en français aux lecteurs d'écran. */
  french: boolean;
};

const iconOf = (s: Suggestion): UiIconName => (s.kind === "word" ? "search" : s.kind === "section" ? "link" : TAG_ICONS[s.category]);

/** Met en avant le début des mots tapés. */
function Marked({ text, words }: { text: string; words: string[] }) {
  return text.split(/([\p{L}\p{N}]+)/u).map((part, i) => {
    const q = i % 2 ? words.filter((w) => plain(part).startsWith(w)).sort((a, b) => b.length - a.length)[0] : undefined;
    return q ? (
      <span key={i}>
        <mark>{part.slice(0, q.length)}</mark>
        {part.slice(q.length)}
      </span>
    ) : (
      part
    );
  });
}

/**
 * Champ de recherche du blog avec suggestions (motif « combobox » du W3C) : ↑ ↓ pour parcourir, Entrée
 * pour choisir, Échap pour fermer. Un mot complète la recherche, un tag filtre la page, un article ou un
 * passage s'ouvre. Les résultats se mettent à jour sous le champ pendant la frappe.
 */
export function BlogSearch({ input, index, query, onQuery, onTag, onClear, text, french }: Props) {
  const id = useId();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const deferred = useDeferredValue(query);
  const items = useMemo(() => suggest(index, deferred), [index, deferred]);
  const words = queryWords(deferred);
  const shown = open && items.length > 0;

  const type = (value: string) => {
    onQuery(value);
    setActive(-1);
    setOpen(true);
  };

  const choose = (s: Suggestion) => {
    setActive(-1);
    if (s.kind === "word") return onQuery(s.text);
    setOpen(false);
    if (s.kind === "tag") onTag(s.category);
    else router.push(s.href);
  };

  const move = (to: number) => {
    const next = (to + items.length) % items.length;
    setOpen(true);
    setActive(next);
    document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && items.length) {
      e.preventDefault();
      move(e.key === "ArrowDown" ? active + 1 : active < 0 ? items.length - 1 : active - 1);
    } else if (e.key === "Enter") {
      if (shown && items[active]) {
        e.preventDefault();
        choose(items[active]);
      } else setOpen(false);
    } else if (e.key === "Escape" && shown) {
      // Premier Échap : ferme la liste ; le suivant efface la recherche (comportement du champ).
      e.preventDefault();
      setOpen(false);
      setActive(-1);
    }
  };

  return (
    <div className={styles.search} role="search">
      <Icon name="search" className={styles.searchIcon} />
      <input
        ref={input}
        type="search"
        className={styles.input}
        value={query}
        onChange={(e) => type(e.target.value)}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onBlur={() => {
          setOpen(false);
          setActive(-1);
        }}
        onKeyDown={onKeyDown}
        placeholder={text.search}
        aria-label={text.search}
        role="combobox"
        aria-expanded={shown}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={shown && active >= 0 ? `${id}-${active}` : undefined}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="search"
      />
      {query && (
        <button type="button" className={styles.clear} onClick={onClear} aria-label={text.clear}>
          <Icon name="xmark" />
        </button>
      )}
      {/* mousedown bloqué : cliquer une suggestion ne retire pas le focus du champ. */}
      <ul id={`${id}-list`} role="listbox" aria-label={text.suggestions} className={styles.list} hidden={!shown} onMouseDown={(e) => e.preventDefault()} data-lenis-prevent>
        {items.map((s, i) => (
          <li
            key={`${s.kind}-${"href" in s ? s.href : s.text}`}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === active}
            className={styles.option}
            onMouseMove={() => i !== active && setActive(i)}
            onClick={() => choose(s)}
          >
            <Icon name={iconOf(s)} />
            <span lang={french || s.kind === "tag" ? undefined : "fr"}>
              <Marked text={s.text} words={words} />
              {s.kind === "section" && <span className={styles.from}>{s.from}</span>}
            </span>
            {s.kind !== "word" && <span className={styles.kind}>{text.kinds[s.kind]}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
