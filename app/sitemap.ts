import type { MetadataRoute } from "next";
import { getOpenPositions } from "@/lib/careers/data";
import { navLinks } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";

/** Every public page plus each open position. Empty until SITE_URL is set. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return [];
  const pages = [...navLinks.map((link) => link.href), "/careers/join-us", "/privacy"];
  const positions = await getOpenPositions();
  return [
    ...pages.map((href) => ({ url: `${siteUrl}${href}` })),
    ...positions.map((p) => ({ url: `${siteUrl}/careers/${p.slug}`, lastModified: p.updatedAt })),
  ];
}
