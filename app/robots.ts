import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** La landing est ouverte à tous les robots, moteurs et assistants IA compris (CLAUDE.md règle 9). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
