import { Suspense } from "react";
import type { Metadata } from "next";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { buildStructuredData } from "./schema";
import {
  fetchEntitySeo,
  fetchGlobalSeo,
  resolveEntityMetadata,
} from "./service";

export async function buildPageMetadata(
  slug: string,
  fallbackTitle?: string,
  fallbackDescription?: string
): Promise<Metadata> {
  return resolveEntityMetadata({
    type: "page",
    key: slug,
    path: slug,
    fallbackTitle,
    fallbackDescription,
  });
}

async function PageSeoJsonLdInner({
  slug,
  fallbackTitle,
  fallbackDescription,
}: {
  slug: string;
  fallbackTitle?: string;
  fallbackDescription?: string;
}) {
  const [globalSeo, entitySeo] = await Promise.all([
    fetchGlobalSeo(),
    fetchEntitySeo("page", slug),
  ]);

  const title =
    entitySeo?.metaTitle?.trim() ||
    fallbackTitle ||
    globalSeo.defaultMetaTitle;
  const description =
    entitySeo?.metaDescription?.trim() ||
    fallbackDescription ||
    globalSeo.defaultMetaDescription;

  const data = buildStructuredData({
    type: "page",
    key: slug,
    path: slug,
    title,
    description,
    globalSeo,
    entitySeo,
  });

  return <JsonLdScript data={data} />;
}

export function PageSeoJsonLd(props: {
  slug: string;
  fallbackTitle?: string;
  fallbackDescription?: string;
}) {
  return (
    <Suspense fallback={null}>
      <PageSeoJsonLdInner {...props} />
    </Suspense>
  );
}
