/**
 * Relais de la lettre d'information (pied de page) vers Google Apps Script — même processus que la
 * liste du lancement (compte à rebours, déc. 2026) : la route valide, puis transmet à Apps Script avec
 * le secret côté serveur ; Apps Script enregistre l'adresse dans la feuille « Abonnés » et envoie
 * l'e-mail de bienvenue (apps-script/Code.gs, mode d'emploi : docs/NEWSLETTER.md).
 * Le navigateur n'appelle jamais Apps Script directement (pas d'en-têtes CORS, secret à protéger).
 */
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Payload = { email?: unknown; consent?: unknown; website?: unknown; turnstile?: unknown; locale?: unknown };

/** Réponse au formulaire. `code` permet au navigateur d'afficher son propre texte (content/landing.fr.ts). */
function json(body: { ok: boolean; code?: "invalid" | "consent" | "soon" | "captcha" | "error" }, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > 8_192) return json({ ok: false, code: "error" }, 413);

  // Même origine seulement : le formulaire vit sur ce site.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host.toLowerCase() !== host.toLowerCase()) return json({ ok: false, code: "error" }, 403);
    } catch {
      return json({ ok: false, code: "error" }, 403);
    }
  }

  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
  } catch {
    return json({ ok: false, code: "error" }, 400);
  }

  // Champ piège rempli : un robot. On répond « c'est noté » sans rien transmettre.
  if (typeof payload.website === "string" && payload.website.trim()) return json({ ok: true });

  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL.test(email)) return json({ ok: false, code: "invalid" }, 400);
  if (payload.consent !== true) return json({ ok: false, code: "consent" }, 400);

  // Cloudflare Turnstile (si TURNSTILE_SECRET_KEY est posée) : un jeton valide, sinon rien ne part.
  const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-nf-client-connection-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!(await verifyTurnstile(payload.turnstile, ip))) return json({ ok: false, code: "captcha" }, 403);

  const scriptUrl = process.env.APPS_SCRIPT_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;
  if (!scriptUrl || !secret) return json({ ok: false, code: "soon" }, 503);

  try {
    const upstream = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        consent: true,
        consentAt: new Date().toISOString(),
        // Langue de la page (fr, en, kr) : notée dans la feuille ; l’e-mail de bienvenue reste en français.
        locale: payload.locale === "en" || payload.locale === "kr" ? payload.locale : "fr",
        source: "prelakay.com/footer",
        secret,
      }),
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
    });
    const result = (await upstream.json()) as { ok?: boolean; error?: string };
    if (upstream.ok && result.ok === true) return json({ ok: true });
    if (result.error === "email_invalide" || result.error === "email_jetable") return json({ ok: false, code: "invalid" }, 400);
    return json({ ok: false, code: "error" }, 502);
  } catch {
    return json({ ok: false, code: "error" }, 502);
  }
}
