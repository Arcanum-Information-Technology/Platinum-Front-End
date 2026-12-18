import { normalizeBaseUrl, resolveAbsoluteUrl } from "./service";
import type {
  EntitySeoMetadata,
  GlobalSeoSettings,
  SeoEntityType,
} from "./types";

function parseCustomJsonLd(raw?: string): Record<string, unknown> | null {
  if (!raw?.trim()) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export function buildStructuredData(opts: {
  type: SeoEntityType;
  key: string;
  path: string;
  title: string;
  description: string;
  image?: string;
  location?: string;
  globalSeo: GlobalSeoSettings;
  entitySeo?: EntitySeoMetadata | null;
}): Record<string, unknown> {
  const custom = parseCustomJsonLd(opts.entitySeo?.customJsonLd);
  if (custom) return custom;

  const baseUrl = normalizeBaseUrl(opts.globalSeo.baseUrl);
  const url =
    opts.entitySeo?.canonicalUrl?.trim() ||
    resolveAbsoluteUrl(baseUrl, opts.path);
  const imageUrl = resolveAbsoluteUrl(
    baseUrl,
    opts.entitySeo?.ogImage?.trim() ||
      opts.image?.trim() ||
      opts.globalSeo.defaultOgImage
  );

  if (opts.type === "brand") {
    return {
      "@context": "https://schema.org",
      "@type": opts.entitySeo?.schemaType?.trim() || "Restaurant",
      name: opts.title,
      description: opts.description,
      url,
      image: imageUrl,
      address: opts.location
        ? { "@type": "PostalAddress", addressLocality: opts.location }
        : undefined,
      parentOrganization: {
        "@type": "Organization",
        name: opts.globalSeo.siteName,
        url: baseUrl,
      },
    };
  }

  const defaultType =
    opts.key === "/"
      ? "Organization"
      : opts.key === "/about-us"
      ? "AboutPage"
      : opts.key === "/contact-us"
      ? "ContactPage"
      : opts.key === "/brands"
      ? "CollectionPage"
      : "WebPage";

  return {
    "@context": "https://schema.org",
    "@type": opts.entitySeo?.schemaType?.trim() || defaultType,
    name: opts.title,
    description: opts.description,
    url,
    image: imageUrl,
  };
}
