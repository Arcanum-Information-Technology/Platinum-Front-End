"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import type { BrandFilterGroup, BrandItem } from "@/data/brands";
import { deleteBrandApi, fetchAdminBrands } from "@/lib/api";
import { BrandCard } from "@/components/admin/brands/BrandCard";
import { DeleteConfirmModal } from "@/components/admin/DeleteConfirmModal";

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
  const [pendingDelete, setPendingDelete] = useState<BrandItem | null>(null);

  useEffect(() => {
    fetchAdminBrands()
      .then(setBrands)
      .catch(() => setBrands([]))
      .finally(() => setLoading(false));
  }, []);

  const confirmDeleteBrand = async () => {
    if (!pendingDelete) return;
    const slug = pendingDelete.slug;
    setPendingDelete(null);
    setBrands((prev) => prev.filter((b) => b.slug !== slug));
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

        <Link
          href="/admin/brands/new"
          className="inline-flex items-center gap-2 rounded-xl bg-[#C99A3D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#9C7024] transition-colors shadow-2xs"
        >
          <Plus className="h-3.5 w-3.5" />
          Add New Brand
        </Link>
      </div>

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
            <BrandCard
              key={brand.slug}
              brand={brand}
              onDelete={() => setPendingDelete(brand)}
            />
          ))}
        </div>
      )}

      <DeleteConfirmModal
        open={pendingDelete !== null}
        title="Delete Brand"
        description={
          pendingDelete
            ? `Are you sure you want to delete "${pendingDelete.name}"? This will remove it from the portfolio and cannot be undone.`
            : ""
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDeleteBrand}
      />
    </div>
  );
}
