import type { Metadata } from "next";
import { buildPageMetadata, PageSeoJsonLd } from "@/lib/seo/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "/contact-us",
    "Contact Us | Platinum Hospitality Management",
    "Connect with Platinum Hospitality Management for franchise opportunities, brand partnerships, and hospitality inquiries."
  );
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSeoJsonLd slug="/contact-us" fallbackTitle="Contact Us | Platinum Hospitality Management" />
      {children}
    </>
  );
}
