import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BrandDetailView from "@/components/brands/BrandDetailView";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { fetchBrandBySlug } from "@/lib/api";
import { buildStructuredData } from "@/lib/seo/schema";
import {
  fetchEntitySeo,
  fetchGlobalSeo,
  resolveEntityMetadata,
} from "@/lib/seo/service";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = await fetchBrandBySlug(slug);
  if (!brand) return {};

  return resolveEntityMetadata({
    type: "brand",
    key: slug,
    path: `/brands/${slug}`,
    fallbackTitle: `${brand.name} | Platinum Hospitality`,
    fallbackDescription: brand.shortDescription || brand.description,
    fallbackImage: brand.photo,
  });
}

async function BrandDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [brand, globalSeo, entitySeo] = await Promise.all([
    fetchBrandBySlug(slug),
    fetchGlobalSeo(),
    fetchEntitySeo("brand", slug),
  ]);

  if (!brand) {
    notFound();
  }

  const schemaData = buildStructuredData({
    type: "brand",
    key: slug,
    path: `/brands/${slug}`,
    title: entitySeo?.metaTitle?.trim() || brand.name,
    description:
      entitySeo?.metaDescription?.trim() ||
      brand.shortDescription ||
      brand.description,
    image: brand.photo,
    location: brand.location,
    globalSeo,
    entitySeo,
  });

  return (
    <>
      <JsonLdScript data={schemaData} />
      <BrandDetailView brand={brand} />
    </>
  );
}

export default function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF6EE]" />}>
      <BrandDetailContent params={params} />
    </Suspense>
  );
}
