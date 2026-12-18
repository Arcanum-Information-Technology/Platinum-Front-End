export type SeoEntityType = "page" | "brand";

export interface GlobalSeoSettings {
  siteName: string;
  baseUrl: string;
  defaultMetaTitle: string;
  defaultMetaDescription: string;
  defaultOgImage: string;
  googleVerification: string;
}

export interface EntitySeoMetadata {
  id?: number;
  entityType: SeoEntityType;
  entityKey: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  schemaType: string;
  customJsonLd: string;
  updatedAt?: string;
}

export const DEFAULT_GLOBAL_SEO: GlobalSeoSettings = {
  siteName: "Platinum Hospitality Management",
  baseUrl: "https://platinumhospitality.ae",
  defaultMetaTitle:
    "Platinum Hospitality Management | UAE Culinary & Dining Portfolio",
  defaultMetaDescription:
    "UAE-based food and beverage management company creating, operating, and elevating exceptional dining concepts including Shakespeare, Otantik, and Chinese Connection.",
  defaultOgImage: "/images/hero-silk.jpg",
  googleVerification: "",
};

export function createEmptyEntitySeo(
  entityType: SeoEntityType,
  entityKey: string
): EntitySeoMetadata {
  return {
    entityType,
    entityKey,
    metaTitle: "",
    metaDescription: "",
    canonicalUrl: "",
    robotsIndex: true,
    robotsFollow: true,
    ogTitle: "",
    ogDescription: "",
    ogImage: "",
    twitterTitle: "",
    twitterDescription: "",
    twitterImage: "",
    schemaType: "",
    customJsonLd: "",
  };
}
