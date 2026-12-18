import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { buildPageMetadata, PageSeoJsonLd } from "@/lib/seo/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/");
}

export default function HomePage() {
  return (
    <>
      <PageSeoJsonLd slug="/" />
      <HomeClient />
    </>
  );
}
