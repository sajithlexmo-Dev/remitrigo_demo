import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// /admin is deliberately not listed here: it sends "noindex" (next.config.ts), and search
// engines can only see that if they are allowed to request the page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
