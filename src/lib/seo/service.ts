import type { Metadata } from "next";
import { API_URL } from "@/lib/api/config";
import {
  DEFAULT_GLOBAL_SEO,
  type EntitySeoMetadata,
  type GlobalSeoSettings,
  type SeoEntityType,
} from "./types";

export async function fetchGlobalSeo(): Promise<GlobalSeoSettings> {
  "use cache";
  try {
    const res = await fetch(`${API_URL}/api/seo/global`, {
      signal: AbortSignal.timeout(800),
    });
    if (!res.ok) return DEFAULT_GLOBAL_SEO;
    const data = (await res.json()) as GlobalSeoSettings | null;
    return data ?? DEFAULT_GLOBAL_SEO;
  } catch {
    return DEFAULT_GLOBAL_SEO;
  }
}

export async function fetchEntitySeo(
  type: SeoEntityType,
  key: string
): Promise<EntitySeoMetadata | null> {
  "use cache";
  try {
    const res = await fetch(
      `${API_URL}/api/seo/entity?type=${type}&key=${encodeURIComponent(key)}`,
      { signal: AbortSignal.timeout(800) }
    );
    if (!res.ok) return null;
    return (await res.json()) as EntitySeoMetadata | null;
  } catch {
    return null;
  }
}

export function normalizeBaseUrl(baseUrl: string): string {
  return (baseUrl || DEFAULT_GLOBAL_SEO.baseUrl).replace(/\/+$/, "");
}

export function resolveAbsoluteUrl(baseUrl: string, pathOrUrl: string): string {
  if (!pathOrUrl) return baseUrl;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const cleanPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${normalizeBaseUrl(baseUrl)}${cleanPath}`;
}

export async function resolveEntityMetadata(opts: {
  type: SeoEntityType;
  key: string;
  path: string;
  fallbackTitle?: string;
  fallbackDescription?: string;
  fallbackImage?: string;
}): Promise<Metadata> {
  const [globalSeo, entitySeo] = await Promise.all([
    fetchGlobalSeo(),
    fetchEntitySeo(opts.type, opts.key),
  ]);

  const baseUrl = normalizeBaseUrl(globalSeo.baseUrl);
  const title =
    entitySeo?.metaTitle?.trim() ||
    opts.fallbackTitle?.trim() ||
    globalSeo.defaultMetaTitle;
  const description =
    entitySeo?.metaDescription?.trim() ||
    opts.fallbackDescription?.trim() ||
    globalSeo.defaultMetaDescription;
  const ogTitle = entitySeo?.ogTitle?.trim() || title;
  const ogDescription = entitySeo?.ogDescription?.trim() || description;
  const ogImage = resolveAbsoluteUrl(
    baseUrl,
    entitySeo?.ogImage?.trim() ||
      opts.fallbackImage?.trim() ||
      globalSeo.defaultOgImage
  );
  const twitterTitle = entitySeo?.twitterTitle?.trim() || ogTitle;
  const twitterDescription =
    entitySeo?.twitterDescription?.trim() || ogDescription;
  const twitterImage = resolveAbsoluteUrl(
    baseUrl,
    entitySeo?.twitterImage?.trim() || ogImage
  );
  const canonical =
    entitySeo?.canonicalUrl?.trim() || resolveAbsoluteUrl(baseUrl, opts.path);

  return {
    title,
    description,
    alternates: { canonical },
    robots: {
      index: entitySeo ? entitySeo.robotsIndex : true,
      follow: entitySeo ? entitySeo.robotsFollow : true,
    },
    verification: globalSeo.googleVerification
      ? { google: globalSeo.googleVerification }
      : undefined,
    openGraph: {
      type: "website",
      siteName: globalSeo.siteName,
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: twitterTitle,
      description: twitterDescription,
      images: [twitterImage],
    },
  };
}
