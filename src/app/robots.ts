import type { MetadataRoute } from "next";
import { SITE_URL } from "@/dados/site";

export const dynamic = "force-static";

// Quem segura o site fora do Google até a troca é o "noindex" das páginas (SITE_PUBLICO, layout.tsx).
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
