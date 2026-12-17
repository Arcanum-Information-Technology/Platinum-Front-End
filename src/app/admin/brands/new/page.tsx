"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Upload } from "lucide-react";
import type { BrandFilterGroup, BrandItem } from "@/data/brands";
import { createBrandApi, uploadImageApi } from "@/lib/api";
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

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function AdminNewBrandPage() {
  const router = useRouter();
  const [slugEdited, setSlugEdited] = useState(false);
  const [brand, setBrand] = useState<BrandItem>({
    slug: "",
    name: "",
    category: "",
    filterGroups: ["Casual Dining"],
    location: "Dubai, UAE",
    photo: "/images/brand-shakespeare.jpg",
    logo: "/images/brand-shakespeare-logo.jpg",
    href: "",
    shortDescription: "",
    description: "",
  });

  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<"photo" | "logo" | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const updateField = <K extends keyof BrandItem>(
    key: K,
    value: BrandItem[K]
  ) => {
    setBrand((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "name" && !slugEdited) {
        const autoSlug = slugify(String(value));
        next.slug = autoSlug;
        if (!prev.href || prev.href.startsWith("/brands/")) {
          next.href = autoSlug ? `/brands/${autoSlug}` : "";
        }
      }
      return next;
    });
    if (errorMsg) setErrorMsg(null);
  };

  const toggleFilterGroup = (group: BrandFilterGroup) => {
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!brand.name.trim() || !brand.slug.trim() || !brand.category.trim()) {
      setErrorMsg("Brand Name, Slug, and Category are required.");
      return;
    }

    setSaving(true);
    setErrorMsg(null);
    try {
      await createBrandApi({
        ...brand,
        href: brand.href.trim() || `/brands/${brand.slug}`,
        description: brand.description.trim() || brand.shortDescription,
      });
      router.push("/admin/brands");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to create brand."
      );
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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
            Add New Brand
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {errorMsg && (
            <span className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700">
              {errorMsg}
            </span>
          )}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C99A3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9C7024] disabled:opacity-60 cursor-pointer shadow-2xs"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Creating..." : "Create Brand"}
          </button>
        </div>
      </div>

      <EditorCard title="1. Brand Identity & Location">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            label="Brand Name *"
            value={brand.name}
            onChange={(v) => updateField("name", v)}
          />
          <EditorInput
            label="URL Slug *"
            value={brand.slug}
            onChange={(v) => {
              setSlugEdited(true);
              updateField("slug", slugify(v));
            }}
          />
          <EditorInput
            label="Category *"
            value={brand.category}
            onChange={(v) => updateField("category", v)}
          />
          <EditorInput
            label="Location *"
            value={brand.location}
            onChange={(v) => updateField("location", v)}
          />
          <EditorInput
            className="sm:col-span-2"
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
          label="Short Description (Card Preview) *"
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
                  alt={brand.name || "Brand preview"}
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
                  alt="Brand logo preview"
                  className="max-h-32 max-w-full rounded-lg object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </EditorCard>
    </form>
  );
}
