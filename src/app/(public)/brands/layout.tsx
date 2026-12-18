import type { Metadata } from "next";
import { buildPageMetadata, PageSeoJsonLd } from "@/lib/seo/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "/brands",
    "Our Brands | Platinum Hospitality Management",
    "Explore our UAE restaurant and café portfolio including Shakespeare, Otantik, Chinese Connection, Gibran & Co, Istanbul Tantouni, Shawarma King, and BOGO."
  );
}

export default function BrandsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSeoJsonLd slug="/brands" fallbackTitle="Our Brands | Platinum Hospitality Management" />
      {children}
    </>
  );
}
