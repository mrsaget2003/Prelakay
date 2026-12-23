/**
 * Compteur de vues du blog (lib/views.ts).
 * GET  /api/views          → { views: { "<slug>": n, … } } (cartes du blog, page d'un article)
 * POST /api/views {slug}   → { views: { … } } après avoir compté une lecture
 * Le navigateur ne compte qu'une fois par article (localStorage) ; ici : même origine, slug d'un article
 * qui existe, pas de robot, et au plus une vue par adresse IP et par article toutes les 30 minutes.
 */
import { getPosts } from "@/lib/blog";
import { addView, getViews } from "@/lib/views";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|curl|wget|python|headless/i;
const recent = new Map<string, number>();
const WINDOW = 30 * 60_000;

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

export async function GET() {
  return json({ views: await getViews() });
}

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > 1_024) return json({ error: "size" }, 413);
  if (!sameOrigin(request)) return json({ error: "origin" }, 403);

  let slug = "";
  try {
    const body = (await request.json()) as { slug?: unknown };
    slug = typeof body.slug === "string" ? body.slug : "";
  } catch {
    return json({ error: "json" }, 400);
  }
  if (!getPosts().some((p) => p.slug === slug)) return json({ error: "slug" }, 404);

  const ua = request.headers.get("user-agent") ?? "";
  const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-nf-client-connection-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "?";
  const key = `${ip}|${slug}`;
  const now = Date.now();
  if (recent.size > 5_000) for (const [k, t] of recent) if (now - t > WINDOW) recent.delete(k);
  if (BOT.test(ua) || now - (recent.get(key) ?? 0) < WINDOW) return json({ views: await getViews() });
  recent.set(key, now);

  return json({ views: await addView(slug) });
}
