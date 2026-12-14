import { notFound } from "next/navigation";
import BrandDetailView from "@/components/brands/BrandDetailView";
import { BRANDS_DATA, getBrandBySlug } from "@/data/brands";

export function generateStaticParams() {
  return BRANDS_DATA.map((brand) => ({ slug: brand.slug }));
}

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  return <BrandDetailView brand={brand} />;
}
