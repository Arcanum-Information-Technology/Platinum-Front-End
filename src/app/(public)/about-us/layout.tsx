import type { Metadata } from "next";
import { buildPageMetadata, PageSeoJsonLd } from "@/lib/seo/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "/about-us",
    "About Us | Platinum Hospitality Management",
    "Learn about Platinum Hospitality Management, our UAE culinary leadership heritage, operational excellence, and vision."
  );
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSeoJsonLd slug="/about-us" fallbackTitle="About Us | Platinum Hospitality Management" />
      {children}
    </>
  );
}
