import type { MetadataRoute } from "next";
import { publicado, siteUrl } from "@/content/config";

export default function robots(): MetadataRoute.Robots {
  if (!publicado) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
