import type { AdminBooking, BookingStatus } from "@/lib/adminTypes";
import { API_URL } from "./config";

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
      createdAt: r.createdAt,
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
  if (!res.ok) throw new Error("Failed to update booking status");
}

export async function createBookingApi(payload: {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  brandSlug: string;
  date?: string;
  time?: string;
  partySize?: number;
  specialRequest?: string;
}): Promise<void> {
  const res = await fetch(`${API_URL}/api/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to submit reservation");
  }
}

export async function deleteBookingApi(code: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/bookings/${code}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete booking");
}
