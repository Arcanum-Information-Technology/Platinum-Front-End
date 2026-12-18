import type { MetadataRoute } from "next";
import { API_URL } from "@/lib/api/config";
import { fetchBrands } from "@/lib/api";
import { fetchGlobalSeo, normalizeBaseUrl } from "@/lib/seo/service";

interface PublicPageRow {
  slug: string;
  updatedAt?: string;
}

async function fetchPublishedPageSlugs(): Promise<PublicPageRow[]> {
  try {
    const res = await fetch(`${API_URL}/api/pages/public`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return (await res.json()) as PublicPageRow[];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [globalSeo, pages, brands] = await Promise.all([
    fetchGlobalSeo(),
    fetchPublishedPageSlugs(),
    fetchBrands(),
  ]);

  const baseUrl = normalizeBaseUrl(globalSeo.baseUrl);
  const seen = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  const addEntry = (path: string, priority: number, updatedAt?: string) => {
    const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
    const url = `${baseUrl}${clean}`;
    if (seen.has(url)) return;
    seen.add(url);
    entries.push({
      url,
      lastModified: updatedAt ? new Date(updatedAt) : new Date(),
      changeFrequency: path === "/" ? "daily" : "weekly",
      priority,
    });
  };

  addEntry("/", 1.0);
  for (const p of pages) {
    addEntry(p.slug, p.slug === "/" ? 1.0 : 0.8, p.updatedAt);
  }
  for (const b of brands) {
    addEntry(`/brands/${b.slug}`, 0.85);
  }

  return entries;
}
