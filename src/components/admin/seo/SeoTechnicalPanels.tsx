import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { GlobalSeoSettings } from "@/lib/seo/types";
import { EditorCard } from "@/components/admin/editors/EditorFields";

export function SitemapRobotsPanel({ globalSeo }: { globalSeo: GlobalSeoSettings }) {
  const base = (globalSeo.baseUrl || "https://platinumhospitality.ae").replace(/\/+$/, "");
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <EditorCard title="Dynamic XML Sitemap (/sitemap.xml)">
        <p className="text-xs text-gray-600 leading-relaxed">
          Automatically includes the Homepage, all published CMS Pages, and all Portfolio Brands using your Base URL ({base}). Unpublished drafts are excluded.
        </p>
        <Link
          href="/sitemap.xml"
          target="_blank"
          className="inline-flex items-center gap-2 rounded-xl border border-[#C99A3D]/50 bg-[#FAF2E1] px-4 py-2 text-xs font-semibold text-[#7A5312] hover:bg-[#F5E8CA]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Open /sitemap.xml
        </Link>
      </EditorCard>

      <EditorCard title="Dynamic Robots.txt (/robots.txt)">
        <p className="text-xs text-gray-600 leading-relaxed">
          Allows search engine crawlers on all public pages, blocks <code>/admin/</code> and <code>/api/</code>, and points crawlers to <code>{base}/sitemap.xml</code>.
        </p>
        <Link
          href="/robots.txt"
          target="_blank"
          className="inline-flex items-center gap-2 rounded-xl border border-[#C99A3D]/50 bg-[#FAF2E1] px-4 py-2 text-xs font-semibold text-[#7A5312] hover:bg-[#F5E8CA]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Open /robots.txt
        </Link>
      </EditorCard>
    </div>
  );
}

export function StructuredDataPanel() {
  const mappings = [
    { page: "Homepage (/)", schema: "Organization" },
    { page: "About Us (/about-us)", schema: "AboutPage" },
    { page: "Contact Us (/contact-us)", schema: "ContactPage" },
    { page: "Brands Directory (/brands)", schema: "CollectionPage" },
    { page: "Individual Brands (/brands/[slug])", schema: "Restaurant" },
    { page: "Custom CMS Pages", schema: "WebPage" },
  ];

  return (
    <EditorCard title="Schema.org JSON-LD Mapping">
      <p className="text-xs text-gray-600">
        Every public route automatically outputs server-rendered JSON-LD structured data, or uses your Custom JSON-LD override if configured on an entity.
      </p>
      <div className="divide-y divide-[#F2EDE4] rounded-xl border border-[#EFEAE0]">
        {mappings.map((m) => (
          <div key={m.page} className="flex items-center justify-between px-4 py-3 text-xs">
            <span className="font-semibold text-gray-900">{m.page}</span>
            <span className="rounded-full border border-[#C99A3D]/40 bg-[#FAF2E1] px-3 py-0.5 font-mono font-semibold text-[#7A5312]">
              {m.schema}
            </span>
          </div>
        ))}
      </div>
    </EditorCard>
  );
}
