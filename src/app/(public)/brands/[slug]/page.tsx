import { notFound } from "next/navigation";
import BrandDetailView from "@/components/brands/BrandDetailView";
import { fetchBrandBySlug } from "@/lib/api";

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = await fetchBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  return <BrandDetailView brand={brand} />;
}
