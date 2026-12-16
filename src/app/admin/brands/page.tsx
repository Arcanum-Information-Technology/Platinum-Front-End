"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { BrandFilterGroup, BrandItem } from "@/data/brands";
import { deleteBrandApi, fetchAdminBrands, updateBrandApi } from "@/lib/api";

const FILTER_GROUPS: Array<"All" | BrandFilterGroup> = [
  "All",
  "Cafés",
  "Fine Dining",
  "Casual Dining",
  "International Cuisine",
];

export default function AdminBrandsPage() {
  const [brands, setBrands] = useState<BrandItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"All" | BrandFilterGroup>(
    "All"
  );
  const [selectedBrand, setSelectedBrand] = useState<BrandItem | null>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    category: "",
    location: "",
    shortDescription: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchAdminBrands()
      .then(setBrands)
      .catch(() => setBrands([]))
      .finally(() => setLoading(false));
  }, []);

  const openEditor = (brand: BrandItem) => {
    setSelectedBrand(brand);
    setEditForm({
      name: brand.name,
      category: brand.category,
      location: brand.location,
      shortDescription: brand.shortDescription,
    });
  };

  const handleSaveBrand = async () => {
    if (!selectedBrand) return;
    setSaving(true);
    try {
      const updated = await updateBrandApi(selectedBrand.slug, editForm);
      setBrands((prev) =>
        prev.map((b) => (b.slug === selectedBrand.slug ? { ...b, ...updated } : b))
      );
      setSelectedBrand(null);
    } catch {
      // Fallback local update if backend isn't running yet
      setBrands((prev) =>
        prev.map((b) => (b.slug === selectedBrand.slug ? { ...b, ...editForm } : b))
      );
      setSelectedBrand(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBrand = async (slug: string) => {
    setBrands((prev) => prev.filter((b) => b.slug !== slug));
    if (selectedBrand?.slug === slug) setSelectedBrand(null);
    try {
      await deleteBrandApi(slug);
    } catch {
      // Ignore if already deleted
    }
  };

  const filteredBrands = useMemo(() => {
    return brands.filter((brand) => {
      const matchesFilter =
        activeFilter === "All" || brand.filterGroups.includes(activeFilter);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        brand.name.toLowerCase().includes(q) ||
        brand.category.toLowerCase().includes(q) ||
        brand.location.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [brands, query, activeFilter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
            Brands &amp; Portfolio
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Portfolio Brands
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage dining concepts, categories, locations, and concept profiles.
          </p>
        </div>

        <button
          type="button"
          onClick={() => brands[0] && openEditor(brands[0])}
          className="inline-flex items-center gap-2 rounded-xl bg-[#C99A3D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#9C7024] transition-colors cursor-pointer shadow-2xs"
        >
          <Plus className="h-3.5 w-3.5" />
          Add New Brand
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-2xs">
        <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1A1D24] md:w-72 focus-within:border-[#C99A3D] focus-within:bg-white">
          <Search className="h-4 w-4 text-stone-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search brand, category, city..."
            className="w-full bg-transparent outline-none placeholder:text-stone-400 text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTER_GROUPS.map((group) => {
            const active = activeFilter === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setActiveFilter(group)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#FAF2E1] text-[#855D19] border border-[#C99A3D]/40 font-semibold"
                    : "bg-[#FAF8F4] text-stone-600 border border-stone-200 hover:text-[#1A1D24]"
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brands Grid */}
      {loading ? (
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center text-sm text-gray-500">
          Loading brands from MySQL...
        </div>
      ) : filteredBrands.length === 0 ? (
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center text-sm text-gray-500">
          No brands found.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredBrands.map((brand) => (
          <div
            key={brand.slug}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs hover:border-[#C99A3D]/60 transition-all"
          >
            {/* Brand Image Banner */}
            <div className="relative h-44 w-full bg-stone-100 overflow-hidden">
              <img
                src={brand.photo}
                alt={brand.name}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {brand.logo && (
                <div className="absolute bottom-3 left-3 h-10 w-10 overflow-hidden rounded-lg border border-white/80 bg-white shadow-md">
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <Link
                href={`/brands/${brand.slug}`}
                target="_blank"
                className="absolute top-3 right-3 rounded-lg border border-white/60 bg-white/90 p-1.5 text-stone-700 hover:text-[#9C7024] shadow-xs transition-colors"
                title="View public brand page"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div>
                <span className="inline-block rounded-md bg-[#FAF2E1] border border-[#C99A3D]/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#855D19]">
                  {brand.category}
                </span>
                <h2 className="mt-2 text-lg font-bold text-gray-900">
                  {brand.name}
                </h2>
              </div>

              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-gray-600">
                <MapPin className="h-3.5 w-3.5 text-[#855D19] shrink-0" />
                {brand.location}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-gray-600 line-clamp-3">
                {brand.shortDescription}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#EFEAE0] flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {brand.filterGroups.slice(0, 2).map((fg) => (
                  <span
                    key={fg}
                    className="rounded-full bg-[#FAF8F4] border border-stone-200 px-2 py-0.5 text-[10px] text-stone-600"
                  >
                    {fg}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEditor(brand)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#1A1D24] hover:border-[#C99A3D] hover:text-[#9C7024] transition-colors cursor-pointer"
                >
                  <Pencil className="h-3 w-3" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteBrand(brand.slug)}
                  className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100 cursor-pointer"
                  title="Delete brand"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            </div>
          </div>
        ))}
      </div>
      )}

      {/* Quick Edit Drawer (UI Preview) */}
      {selectedBrand && (
        <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/35 backdrop-blur-xs">
          <div className="h-full w-full max-w-lg overflow-y-auto border-l border-[#E6DFD3] bg-white p-6 sm:p-7 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EFEAE0] pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9C7024]">
                  Brand Editor (UI Preview)
                </p>
                <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#1A1D24]">
                  {selectedBrand.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBrand(null)}
                className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1A1D24] outline-none focus:border-[#C99A3D] focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                    Category
                  </label>
                  <input
                    type="text"
                    value={editForm.category}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1A1D24] outline-none focus:border-[#C99A3D] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                    Location
                  </label>
                  <input
                    type="text"
                    value={editForm.location}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1A1D24] outline-none focus:border-[#C99A3D] focus:bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                  Short Description
                </label>
                <textarea
                  rows={3}
                  value={editForm.shortDescription}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      shortDescription: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1A1D24] outline-none focus:border-[#C99A3D] focus:bg-white"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFEAE0] flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedBrand(null)}
                className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSaveBrand}
                className="rounded-xl bg-[#C99A3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9C7024] disabled:opacity-60 cursor-pointer"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
