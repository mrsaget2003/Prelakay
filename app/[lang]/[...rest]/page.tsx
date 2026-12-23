import { notFound } from "next/navigation";

/** Toute adresse inconnue sous une langue (/fr/xyz…) affiche la page 404 de cette langue (app/[lang]/not-found.tsx). */
export default function Unknown() {
  notFound();
}
