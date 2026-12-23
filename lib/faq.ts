/**
 * FAQ de la landing, pilotée par data/faq/ (même règle que les autres FAQ : contenu éditable dans data/,
 * jamais écrit dans le code) : landing-faq.json (français, la source), landing-faq.en.json et
 * landing-faq.kr.json (traductions, mêmes id).
 */
import fr from "@/data/faq/landing-faq.json";
import en from "@/data/faq/landing-faq.en.json";
import kr from "@/data/faq/landing-faq.kr.json";
import { stripMarkers } from "@/content/markers";
import type { Locale } from "@/lib/i18n";

export type FaqItem = { id: string; q: string; r: string };
export type Faq = { title: string; items: FaqItem[] };

type Data = { titre: string; questions: FaqItem[] };
const DATA: Record<Locale, Data> = { fr, en, kr };

const MARKER = /\[(?:COPY À VALIDER|À CONFIRMER|TEXTE JURIDIQUE À FOURNIR)\]/;

/** Typographie française : espace insécable avant ? ! : ; » (le « ? » ne part jamais seul à la ligne). */
const frType = (t: string) => stripMarkers(t).replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

/** Titre et questions prêts à afficher (marqueurs retirés). */
export function getFaq(lang: Locale): Faq {
  const d = DATA[lang];
  const tidy = lang === "fr" ? frType : stripMarkers;
  return {
    title: tidy(d.titre),
    items: d.questions.filter((it) => it.id && it.q && it.r).map((it) => ({ id: it.id.trim(), q: tidy(it.q), r: tidy(it.r) })),
  };
}

/** Données FAQPage pour Google : seulement les questions et réponses sans marqueur (validées). */
export function faqJsonLd(lang: Locale) {
  const validated = DATA[lang].questions.filter((it) => it.q && it.r && !MARKER.test(it.q) && !MARKER.test(it.r));
  if (validated.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang === "kr" ? "ht" : lang,
    mainEntity: validated.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.r },
    })),
  };
}
