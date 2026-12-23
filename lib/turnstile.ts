/**
 * Vérification Cloudflare Turnstile côté serveur (le widget : components/ui/Turnstile.tsx).
 * Docs : https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 */
/** Vérifie le jeton auprès de Cloudflare. Sans TURNSTILE_SECRET_KEY, la vérification est sautée. */
export async function verifyTurnstile(token: unknown, ip?: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const j = (await r.json()) as { success?: boolean };
    return j.success === true;
  } catch {
    return false;
  }
}
