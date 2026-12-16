import {
  BRANDS_DATA,
  getBrandBySlug,
  type BrandItem,
} from "@/data/brands";
import type {
  AdminBooking,
  AdminInquiry,
  BookingStatus,
  CmsPage,
  CorporateProfile,
  InquiryStatus,
  InquiryType,
  PageStatus,
} from "@/lib/adminTypes";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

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
  try {
    const res = await fetch(`${API_URL}/api/brands/${slug}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Brand not found");
    return (await res.json()) as BrandItem;
  } catch {
    return getBrandBySlug(slug);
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
  if (!res.ok) {
    throw new Error("Failed to update brand");
  }
  return (await res.json()) as BrandItem;
}

export async function fetchCorporateProfile(): Promise<CorporateProfile | null> {
  try {
    const res = await fetch(`${API_URL}/api/corporate`, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as CorporateProfile;
  } catch {
    return null;
  }
}

export async function updateCorporateProfileApi(
  payload: CorporateProfile
): Promise<CorporateProfile> {
  const res = await fetch(`${API_URL}/api/corporate`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error("Failed to update corporate profile");
  }
  return (await res.json()) as CorporateProfile;
}

interface ApiBookingRecord {
  code: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  brand?: { name: string; slug: string };
  date: string;
  time: string;
  partySize: number;
  status: BookingStatus;
  specialRequest?: string | null;
  createdAt: string;
}

export async function fetchBookings(): Promise<AdminBooking[]> {
  try {
    const res = await fetch(`${API_URL}/api/bookings`, {
      cache: "no-store",
      credentials: "include",
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as ApiBookingRecord[];
    return rows.map((r) => ({
      id: r.code,
      guestName: r.guestName,
      guestEmail: r.guestEmail,
      guestPhone: r.guestPhone,
      brandName: r.brand?.name ?? "Venue",
      brandSlug: r.brand?.slug ?? "",
      date: r.date,
      time: r.time,
      partySize: r.partySize,
      status: r.status,
      specialRequest: r.specialRequest ?? undefined,
      createdAt: new Date(r.createdAt).toLocaleDateString(),
    }));
  } catch {
    return [];
  }
}

export async function updateBookingStatusApi(
  code: string,
  status: BookingStatus
): Promise<void> {
  const res = await fetch(`${API_URL}/api/bookings/${code}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    throw new Error("Failed to update booking status");
  }
}

interface ApiInquiryRecord {
  code: string;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  meta?: string | null;
  status: InquiryStatus;
  createdAt: string;
}

export async function fetchInquiries(): Promise<AdminInquiry[]> {
  try {
    const res = await fetch(`${API_URL}/api/inquiries`, {
      cache: "no-store",
      credentials: "include",
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as ApiInquiryRecord[];
    return rows.map((r) => ({
      id: r.code,
      type: r.type,
      name: r.name,
      email: r.email,
      phone: r.phone,
      subject: r.subject,
      message: r.message,
      meta: r.meta ?? "",
      status: r.status,
      createdAt: new Date(r.createdAt).toLocaleDateString(),
    }));
  } catch {
    return [];
  }
}

export async function updateInquiryStatusApi(
  code: string,
  status: InquiryStatus
): Promise<void> {
  const res = await fetch(`${API_URL}/api/inquiries/${code}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    throw new Error("Failed to update inquiry status");
  }
}

export async function createInquiryApi(payload: {
  type: InquiryType;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message?: string;
  meta?: string;
}): Promise<void> {
  const res = await fetch(`${API_URL}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error("Failed to submit inquiry");
  }
}

export async function deleteBrandApi(slug: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/brands/${slug}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete brand");
}

export async function deleteBookingApi(code: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/bookings/${code}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete booking");
}

export async function deleteInquiryApi(code: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/inquiries/${code}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete inquiry");
}

export async function fetchPages(): Promise<CmsPage[]> {
  try {
    const res = await fetch(`${API_URL}/api/pages`, {
      cache: "no-store",
      credentials: "include",
    });
    if (!res.ok) return [];
    return (await res.json()) as CmsPage[];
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
