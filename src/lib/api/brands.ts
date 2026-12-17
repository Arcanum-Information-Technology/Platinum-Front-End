import {
  BRANDS_DATA,
  getBrandBySlug,
  type BrandItem,
} from "@/data/brands";
import { API_URL } from "./config";

export async function fetchBrands(): Promise<BrandItem[]> {
  try {
    const res = await fetch(`${API_URL}/api/brands`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch brands");
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return BRANDS_DATA;
  }
}

export async function fetchAdminBrands(): Promise<BrandItem[]> {
  const res = await fetch(`${API_URL}/api/brands`, {
    cache: "no-store",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch brands");
  return (await res.json()) as BrandItem[];
}

export async function fetchBrandBySlug(
  slug: string
): Promise<BrandItem | undefined> {
  const fallback = getBrandBySlug(slug);
  try {
    const res = await fetch(`${API_URL}/api/brands/${slug}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Brand not found");
    const brand = (await res.json()) as BrandItem;
    return {
      ...brand,
      conceptProfile: brand.conceptProfile ?? fallback?.conceptProfile,
      pillars:
        brand.pillars && brand.pillars.length > 0
          ? brand.pillars
          : fallback?.pillars,
    };
  } catch {
    return fallback;
  }
}

export async function updateBrandApi(
  slug: string,
  payload: Partial<BrandItem>
): Promise<BrandItem> {
  const res = await fetch(`${API_URL}/api/brands/${slug}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update brand");
  return (await res.json()) as BrandItem;
}

export async function createBrandApi(payload: BrandItem): Promise<BrandItem> {
  const res = await fetch(`${API_URL}/api/brands`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to create brand");
  }
  return (await res.json()) as BrandItem;
}

export async function deleteBrandApi(slug: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/brands/${slug}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete brand");
}
