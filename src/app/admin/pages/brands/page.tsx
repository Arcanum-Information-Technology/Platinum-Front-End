"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DEFAULT_BRANDS_PAGE_CONTENT,
  type BrandsPageContent,
} from "@/lib/subpageContent";
import type { BrandItem } from "@/data/brands";
import { fetchAdminBrands, fetchPageBySlug, updatePageApi } from "@/lib/api";
import { PageEditorShell } from "@/components/admin/editors/PageEditorShell";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

export default function AdminBrandsPageEditor() {
  const [pageId, setPageId] = useState<number | null>(null);
  const [content, setContent] = useState<BrandsPageContent>(
    DEFAULT_BRANDS_PAGE_CONTENT
  );
  const [brands, setBrands] = useState<BrandItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetchPageBySlug("/brands"),
      fetchAdminBrands().catch(() => [] as BrandItem[]),
    ])
      .then(([page, brandList]) => {
        if (page) {
          setPageId(page.id);
          const sec = page.sections as Partial<BrandsPageContent> | undefined;
          setContent({
            hero: { ...DEFAULT_BRANDS_PAGE_CONTENT.hero, ...sec?.hero },
            portfolio: {
              ...DEFAULT_BRANDS_PAGE_CONTENT.portfolio,
              ...sec?.portfolio,
            },
          });
        }
        setBrands(brandList);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!pageId) return setErrorMsg("Brands page record not found.");
    setSaving(true);
    setErrorMsg(null);
    try {
      await updatePageApi(pageId, {
        sections: content as unknown as Record<string, unknown>,
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } catch {
      setErrorMsg("Failed to save Brands page content.");
    } finally {
      setSaving(false);
    }
  };

  const updateHero = (key: keyof BrandsPageContent["hero"], val: string) => {
    setContent((prev) => ({ ...prev, hero: { ...prev.hero, [key]: val } }));
    if (savedToast) setSavedToast(false);
  };

  const updatePortfolio = (
    key: keyof BrandsPageContent["portfolio"],
    val: string
  ) => {
    setContent((prev) => ({
      ...prev,
      portfolio: { ...prev.portfolio, [key]: val },
    }));
    if (savedToast) setSavedToast(false);
  };

  return (
    <PageEditorShell
      title="Edit Brands Page Content"
      previewHref="/brands"
      previewLabel="Preview Brands"
      loading={loading}
      saving={saving}
      savedToast={savedToast}
      errorMsg={errorMsg}
      onSubmit={handleSave}
    >
      <EditorCard title="1. Brands Hero Banner">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput
            label="Eyebrow"
            value={content.hero.eyebrow}
            onChange={(v) => updateHero("eyebrow", v)}
          />
          <EditorInput
            label="Title Start"
            value={content.hero.titleStart}
            onChange={(v) => updateHero("titleStart", v)}
          />
          <EditorInput
            label="Title Highlight (Gold)"
            value={content.hero.titleHighlight}
            onChange={(v) => updateHero("titleHighlight", v)}
          />
          <EditorTextarea
            className="sm:col-span-3"
            label="Subtitle"
            value={content.hero.subtitle}
            onChange={(v) => updateHero("subtitle", v)}
          />
        </div>
      </EditorCard>

      <EditorCard title="2. Portfolio Collection Header">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            label="Eyebrow"
            value={content.portfolio.eyebrow}
            onChange={(v) => updatePortfolio("eyebrow", v)}
          />
          <EditorInput
            label="Section Title"
            value={content.portfolio.title}
            onChange={(v) => updatePortfolio("title", v)}
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Subtitle"
            value={content.portfolio.subtitle}
            onChange={(v) => updatePortfolio("subtitle", v)}
          />
        </div>
      </EditorCard>

      {/* Individual Brand Pages Shortcut */}
      <EditorCard title="3. Individual Brand Pages">
        <p className="text-sm text-gray-600">
          Select any brand below to open its dedicated full-page editor.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => (
            <Link
              key={brand.slug}
              href={`/admin/brands/${brand.slug}`}
              className="flex items-center justify-between rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] px-4 py-3 hover:border-[#C99A3D] transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {brand.name}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {brand.category}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-[#855D19] shrink-0" />
            </Link>
          ))}
        </div>
      </EditorCard>
    </PageEditorShell>
  );
}
