import type { Metadata } from "next";
import { buildPageMetadata, PageSeoJsonLd } from "@/lib/seo/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "/franchise",
    "Franchise Partnerships | Platinum Hospitality Management",
    "Partner with Platinum Hospitality Management to launch and scale proven F&B restaurant and café brands."
  );
}

export default function FranchiseLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSeoJsonLd slug="/franchise" fallbackTitle="Franchise Partnerships | Platinum Hospitality Management" />
      {children}
    </>
  );
}
