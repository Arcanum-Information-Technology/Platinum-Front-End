import type { CmsPage, PageStatus } from "@/lib/adminTypes";
import { API_URL } from "./config";

const DEFAULT_CMS_PAGES: CmsPage[] = [
  { id: 1, title: "Home", slug: "/", template: "Home", sectionsCount: 10, status: "published", isSystem: true },
  { id: 2, title: "About Us", slug: "/about-us", template: "About", sectionsCount: 8, status: "published", isSystem: true },
  { id: 3, title: "Brands", slug: "/brands", template: "Brands", sectionsCount: 4, status: "published", isSystem: true },
  { id: 4, title: "Franchise", slug: "/franchise", template: "Franchise", sectionsCount: 3, status: "published", isSystem: true },
  { id: 5, title: "Contact Us", slug: "/contact-us", template: "Contact", sectionsCount: 3, status: "published", isSystem: true },
  { id: 6, title: "Catering", slug: "/catering", template: "Catering", sectionsCount: 3, status: "published", isSystem: true },
  { id: 7, title: "Shakespeare", slug: "/brands/shakespeare", template: "Brand", sectionsCount: 6, status: "published", isSystem: false },
  { id: 8, title: "Otantik Café & Restaurant", slug: "/brands/otantik", template: "Brand", sectionsCount: 6, status: "published", isSystem: false },
  { id: 9, title: "Chinese Connection", slug: "/brands/chinese-connection", template: "Brand", sectionsCount: 6, status: "published", isSystem: false },
  { id: 10, title: "Gibran & Co", slug: "/brands/gibran", template: "Brand", sectionsCount: 6, status: "published", isSystem: false },
  { id: 11, title: "Istanbul Tantouni", slug: "/brands/istanbul-tantouni", template: "Brand", sectionsCount: 6, status: "published", isSystem: false },
  { id: 12, title: "Shawarma King", slug: "/brands/shawarma-king", template: "Brand", sectionsCount: 6, status: "published", isSystem: false },
  { id: 13, title: "BOGO", slug: "/brands/bogo", template: "Brand", sectionsCount: 6, status: "published", isSystem: false },
];

export async function fetchPages(): Promise<CmsPage[]> {
  try {
    const res = await fetch(`${API_URL}/api/pages`, {
      cache: "no-store",
      credentials: "include",
    });
    if (!res.ok) return DEFAULT_CMS_PAGES;
    const rows = (await res.json()) as CmsPage[];
    return rows.length > 0 ? rows : DEFAULT_CMS_PAGES;
  } catch {
    return DEFAULT_CMS_PAGES;
  }
}

export async function fetchPublicPages(): Promise<
  Array<{
    title: string;
    slug: string;
    isSystem: boolean;
    showInNav?: boolean;
    updatedAt?: string;
  }>
> {
  try {
    const res = await fetch(`${API_URL}/api/pages/public`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return (await res.json()) as Array<{
      title: string;
      slug: string;
      isSystem: boolean;
      showInNav?: boolean;
      updatedAt?: string;
    }>;
  } catch {
    return [];
  }
}

export async function fetchPageBySlug(slug: string): Promise<CmsPage | null> {
  try {
    const res = await fetch(
      `${API_URL}/api/pages/by-slug?slug=${encodeURIComponent(slug)}`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;
    return (await res.json()) as CmsPage;
  } catch {
    return null;
  }
}

export async function createPageApi(payload: {
  title: string;
  slug: string;
  template: string;
  sectionsCount: number;
  sections?: unknown;
  status: PageStatus;
}): Promise<CmsPage> {
  const res = await fetch(`${API_URL}/api/pages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to create page");
  return (await res.json()) as CmsPage;
}

export async function updatePageApi(
  id: number,
  payload: Partial<CmsPage>
): Promise<CmsPage> {
  const res = await fetch(`${API_URL}/api/pages/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update page");
  return (await res.json()) as CmsPage;
}

export async function deletePageApi(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/pages/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete page");
}
