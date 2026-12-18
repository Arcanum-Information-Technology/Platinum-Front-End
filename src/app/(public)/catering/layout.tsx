import type { Metadata } from "next";
import { buildPageMetadata, PageSeoJsonLd } from "@/lib/seo/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "/catering",
    "Catering & Events | Platinum Hospitality Management",
    "Bespoke catering solutions for corporate galas, private dining, and executive events across the UAE."
  );
}

export default function CateringLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSeoJsonLd slug="/catering" fallbackTitle="Catering & Events | Platinum Hospitality Management" />
      {children}
    </>
  );
}
