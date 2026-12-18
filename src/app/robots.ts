import type { MetadataRoute } from "next";
import { fetchGlobalSeo, normalizeBaseUrl } from "@/lib/seo/service";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const globalSeo = await fetchGlobalSeo();
  const baseUrl = normalizeBaseUrl(globalSeo.baseUrl);

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
