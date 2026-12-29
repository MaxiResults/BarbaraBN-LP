import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/metodo-alta", "/termos", "/privacidade", "/reembolso"].map((p) => ({ url: siteUrl + p }));
}
