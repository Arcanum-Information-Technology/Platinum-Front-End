"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import type { BrandFilterGroup, BrandItem } from "@/data/brands";
import { createBrandApi, uploadImageApi } from "@/lib/api";
import { BrandFormFields } from "@/components/admin/brands/BrandFormFields";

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

      <BrandFormFields
        brand={brand}
        showSlugField
        uploadingField={uploadingField}
        onUpdateField={updateField}
        onSlugChange={(v) => {
          setSlugEdited(true);
          updateField("slug", slugify(v));
        }}
        onToggleFilterGroup={toggleFilterGroup}
        onUploadImage={handleImageUpload}
      />
    </form>
  );
}
