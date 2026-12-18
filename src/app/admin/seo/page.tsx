"use client";

import { useEffect, useState } from "react";
import type { BrandItem } from "@/data/brands";
import type { CmsPage } from "@/lib/adminTypes";
import {
  DEFAULT_GLOBAL_SEO,
  type EntitySeoMetadata,
  type GlobalSeoSettings,
} from "@/lib/seo/types";
import { fetchGlobalSeo } from "@/lib/seo/service";
import { fetchAllEntitySeoApi, fetchBrands, fetchPages } from "@/lib/api";
import { SeoOverviewCards } from "@/components/admin/seo/SeoOverviewCards";
import { GlobalSeoForm } from "@/components/admin/seo/GlobalSeoForm";
import { EntitySeoEditor } from "@/components/admin/seo/EntitySeoEditor";
import {
  SitemapRobotsPanel,
  StructuredDataPanel,
} from "@/components/admin/seo/SeoTechnicalPanels";

type SeoTab = "global" | "pages" | "brands" | "technical" | "schema";

export default function AdminSeoPage() {
  const [tab, setTab] = useState<SeoTab>("global");
  const [globalSeo, setGlobalSeo] = useState<GlobalSeoSettings>(DEFAULT_GLOBAL_SEO);
  const [pages, setPages] = useState<CmsPage[]>([]);
  const [brands, setBrands] = useState<BrandItem[]>([]);
  const [entities, setEntities] = useState<EntitySeoMetadata[]>([]);
  const [selectedPageSlug, setSelectedPageSlug] = useState("/");
  const [selectedBrandSlug, setSelectedBrandSlug] = useState("shakespeare");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchGlobalSeo(),
      fetchPages(),
      fetchBrands(),
      fetchAllEntitySeoApi(),
    ])
      .then(([g, p, b, e]) => {
        setGlobalSeo(g);
        const nonBrandPages = p.filter((x) => !x.slug.startsWith("/brands/"));
        setPages(nonBrandPages);
        if (nonBrandPages[0]) setSelectedPageSlug(nonBrandPages[0].slug);
        setBrands(b);
        if (b[0]) setSelectedBrandSlug(b[0].slug);
        setEntities(e);
      })
      .finally(() => setLoading(false));
  }, []);

  const totalTrackable = pages.length + brands.length;
  const configuredKeys = new Set(
    entities.filter((e) => e.metaTitle || e.metaDescription).map((e) => `${e.entityType}:${e.entityKey}`)
  );
  const customCount = configuredKeys.size;
  const missingCount = Math.max(0, totalTrackable - customCount);

  const selectedPage = pages.find((p) => p.slug === selectedPageSlug);
  const selectedBrand = brands.find((b) => b.slug === selectedBrandSlug);

  const handleEntitySaved = (saved: EntitySeoMetadata) => {
    setEntities((prev) => {
      const idx = prev.findIndex(
        (x) => x.entityType === saved.entityType && x.entityKey === saved.entityKey
      );
      if (idx >= 0) return prev.map((x, i) => (i === idx ? saved : x));
      return [...prev, saved];
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
          SEO &amp; Marketing
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
          SEO Management
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Configure global defaults, per-page &amp; brand metadata, Open Graph previews, sitemaps, and Schema.org JSON-LD.
        </p>
      </div>

      <SeoOverviewCards
        globalConfigured={Boolean(globalSeo.defaultMetaTitle && globalSeo.baseUrl)}
        customPagesCount={customCount}
        missingSeoCount={missingCount}
      />

      <div className="flex flex-wrap gap-2 rounded-2xl border border-[#E6DFD3] bg-white p-3 shadow-2xs">
        {(
          [
            { key: "global", label: "Global SEO Settings" },
            { key: "pages", label: `Page SEO (${pages.length})` },
            { key: "brands", label: `Brand SEO (${brands.length})` },
            { key: "technical", label: "Sitemap & Robots" },
            { key: "schema", label: "Structured Data" },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer border ${
              tab === t.key
                ? "bg-[#FAF2E1] text-[#7A5312] border-[#C99A3D]/45"
                : "bg-[#FAF8F4] text-gray-600 border-gray-300 hover:text-gray-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-12 text-center text-sm text-gray-500">
          Loading SEO configuration...
        </div>
      ) : tab === "global" ? (
        <GlobalSeoForm initial={globalSeo} onSaved={setGlobalSeo} />
      ) : tab === "pages" && selectedPage ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {pages.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPageSlug(p.slug)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                  selectedPageSlug === p.slug
                    ? "bg-[#9C7024] text-white border-[#9C7024]"
                    : "bg-white text-gray-700 border-gray-300"
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>
          <EntitySeoEditor
            entityType="page"
            entityKey={selectedPage.slug}
            entityName={selectedPage.title}
            fallbackTitle={`${selectedPage.title} | ${globalSeo.siteName}`}
            fallbackDescription={globalSeo.defaultMetaDescription}
            fallbackImage={globalSeo.defaultOgImage}
            globalSeo={globalSeo}
            onSaved={handleEntitySaved}
          />
        </div>
      ) : tab === "brands" && selectedBrand ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {brands.map((b) => (
              <button
                key={b.slug}
                type="button"
                onClick={() => setSelectedBrandSlug(b.slug)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                  selectedBrandSlug === b.slug
                    ? "bg-[#9C7024] text-white border-[#9C7024]"
                    : "bg-white text-gray-700 border-gray-300"
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
          <EntitySeoEditor
            entityType="brand"
            entityKey={selectedBrand.slug}
            entityName={selectedBrand.name}
            fallbackTitle={`${selectedBrand.name} | ${globalSeo.siteName}`}
            fallbackDescription={selectedBrand.shortDescription || selectedBrand.description}
            fallbackImage={selectedBrand.photo}
            globalSeo={globalSeo}
            onSaved={handleEntitySaved}
          />
        </div>
      ) : tab === "technical" ? (
        <SitemapRobotsPanel globalSeo={globalSeo} />
      ) : (
        <StructuredDataPanel />
      )}
    </div>
  );
}
