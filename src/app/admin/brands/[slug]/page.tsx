"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Save,
  Upload,
} from "lucide-react";
import type { BrandFilterGroup, BrandItem } from "@/data/brands";
import { fetchBrandBySlug, updateBrandApi, uploadImageApi } from "@/lib/api";
import {
  EDITOR_LABEL_CLASS,
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

const ALL_FILTER_GROUPS: BrandFilterGroup[] = [
  "Cafés",
  "Fine Dining",
  "Casual Dining",
  "International Cuisine",
];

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
      {/* Sticky Header */}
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
          <EditorCard title="1. Brand Identity & Location">
            <div className="grid gap-4 sm:grid-cols-2">
              <EditorInput
                label="Brand Name"
                value={brand.name}
                onChange={(v) => updateField("name", v)}
              />
              <EditorInput
                label="Category"
                value={brand.category}
                onChange={(v) => updateField("category", v)}
              />
              <EditorInput
                label="Location"
                value={brand.location}
                onChange={(v) => updateField("location", v)}
              />
              <EditorInput
                label="External Website / Social URL"
                value={brand.href}
                onChange={(v) => updateField("href", v)}
              />
            </div>

            <div className="pt-2">
              <p className={EDITOR_LABEL_CLASS}>Portfolio Filter Categories</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {ALL_FILTER_GROUPS.map((group) => {
                  const active = brand.filterGroups.includes(group);
                  return (
                    <button
                      key={group}
                      type="button"
                      onClick={() => toggleFilterGroup(group)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer border ${
                        active
                          ? "bg-[#FAF2E1] text-[#7A5312] border-[#C99A3D]/45"
                          : "bg-[#FAF8F4] text-gray-600 border-gray-300 hover:text-gray-900"
                      }`}
                    >
                      {group}
                    </button>
                  );
                })}
              </div>
            </div>
          </EditorCard>

          <EditorCard title="2. Descriptions">
            <EditorTextarea
              label="Short Description (Card Preview)"
              value={brand.shortDescription}
              onChange={(v) => updateField("shortDescription", v)}
            />
            <EditorTextarea
              label="Full Description (Brand Page)"
              value={brand.description}
              onChange={(v) => updateField("description", v)}
            />
          </EditorCard>

          <EditorCard title="3. Media Assets">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-3">
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <EditorInput
                      label="Card / Hero Photo Path"
                      value={brand.photo}
                      onChange={(v) => updateField("photo", v)}
                    />
                  </div>
                  <label className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19] transition-colors cursor-pointer shrink-0">
                    <Upload className="h-3.5 w-3.5 text-[#855D19]" />
                    <span>
                      {uploadingField === "photo" ? "Uploading..." : "Upload"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingField !== null}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        handleImageUpload("photo", file);
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
                {brand.photo && (
                  <div className="h-44 overflow-hidden rounded-xl border border-[#EFEAE0] bg-stone-100">
                    <img
                      src={brand.photo}
                      alt={brand.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>
              <div className="space-y-3">
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <EditorInput
                      label="Brand Logo Path"
                      value={brand.logo}
                      onChange={(v) => updateField("logo", v)}
                    />
                  </div>
                  <label className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19] transition-colors cursor-pointer shrink-0">
                    <Upload className="h-3.5 w-3.5 text-[#855D19]" />
                    <span>
                      {uploadingField === "logo" ? "Uploading..." : "Upload"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingField !== null}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        handleImageUpload("logo", file);
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
                {brand.logo && (
                  <div className="flex h-44 items-center justify-center overflow-hidden rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4">
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      className="max-h-32 max-w-full rounded-lg object-contain"
                    />
                  </div>
                )}
              </div>
            </div>
          </EditorCard>
        </>
      ) : null}
    </form>
  );
}
