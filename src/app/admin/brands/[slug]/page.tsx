"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink, Save } from "lucide-react";
import type { BrandFilterGroup, BrandItem } from "@/data/brands";
import { fetchBrandBySlug, updateBrandApi, uploadImageApi } from "@/lib/api";
import { BrandFormFields } from "@/components/admin/brands/BrandFormFields";
import { EntitySeoEditor } from "@/components/admin/seo/EntitySeoEditor";
import { DEFAULT_GLOBAL_SEO, type GlobalSeoSettings } from "@/lib/seo/types";
import { fetchGlobalSeo } from "@/lib/seo/service";

export default function AdminBrandDetailEditor() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";

  const [brand, setBrand] = useState<BrandItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<"photo" | "logo" | null>(
    null
  );
  const [savedToast, setSavedToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [globalSeo, setGlobalSeo] = useState<GlobalSeoSettings>(DEFAULT_GLOBAL_SEO);

  useEffect(() => {
    fetchGlobalSeo().then(setGlobalSeo);
  }, []);

  useEffect(() => {
    if (!slug) return;
    fetchBrandBySlug(slug)
      .then((data) => {
        if (data) setBrand(data);
        else setErrorMsg("Brand not found.");
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const updateField = <K extends keyof BrandItem>(
    key: K,
    value: BrandItem[K]
  ) => {
    setBrand((prev) => (prev ? { ...prev, [key]: value } : prev));
    if (savedToast) setSavedToast(false);
    if (errorMsg) setErrorMsg(null);
  };

  const toggleFilterGroup = (group: BrandFilterGroup) => {
    if (!brand) return;
    const exists = brand.filterGroups.includes(group);
    const next = exists
      ? brand.filterGroups.filter((g) => g !== group)
      : [...brand.filterGroups, group];
    if (next.length > 0) updateField("filterGroups", next);
  };

  const handleImageUpload = async (
    field: "photo" | "logo",
    file: File | undefined
  ) => {
    if (!file) return;
    setUploadingField(field);
    setErrorMsg(null);
    try {
      const url = await uploadImageApi(file);
      updateField(field, url);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to upload image."
      );
    } finally {
      setUploadingField(null);
    }
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!brand) return;
    setSaving(true);
    setErrorMsg(null);
    try {
      const updated = await updateBrandApi(brand.slug, brand);
      setBrand(updated);
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } catch {
      setErrorMsg("Failed to save brand changes to MySQL.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="sticky top-16 z-20 -mx-4 px-4 py-4 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#E6DFD3] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/admin/brands"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#855D19] hover:text-[#9C7024]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio Brands
          </Link>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900">
            {brand ? `Edit ${brand.name}` : "Edit Brand"}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {errorMsg && (
            <span className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700">
              {errorMsg}
            </span>
          )}
          {savedToast && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Saved to MySQL
            </span>
          )}
          <Link
            href={`/brands/${slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Preview Brand
          </Link>
          <button
            type="submit"
            disabled={saving || loading || !brand}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C99A3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9C7024] disabled:opacity-60 cursor-pointer shadow-2xs"
          >
            <Save className="h-3.5 w-3.5" />
            {loading ? "Loading..." : saving ? "Saving..." : "Save Brand"}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center text-sm text-gray-500">
          Loading brand details...
        </div>
      ) : brand ? (
        <>
          <BrandFormFields
            brand={brand}
            uploadingField={uploadingField}
            onUpdateField={updateField}
            onToggleFilterGroup={toggleFilterGroup}
            onUploadImage={handleImageUpload}
          />
          <EntitySeoEditor
            entityType="brand"
            entityKey={brand.slug}
            entityName={brand.name}
            fallbackTitle={`${brand.name} | ${globalSeo.siteName}`}
            fallbackDescription={brand.shortDescription || brand.description}
            fallbackImage={brand.photo}
            globalSeo={globalSeo}
          />
        </>
      ) : null}
    </form>
  );
}
