"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Search, Trash2, X } from "lucide-react";
import type { AdminBooking, BookingStatus } from "@/lib/adminTypes";
import {
  deleteBookingApi,
  fetchBookings,
  updateBookingStatusApi,
} from "@/lib/api";

const STATUS_TABS: Array<"all" | BookingStatus> = [
  "all",
  "pending",
  "confirmed",
  "cancelled",
];

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>(
    "all"
  );
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBookings()
      .then(setBookings)
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
    try {
      await updateBookingStatusApi(id, status);
    } catch {
      // Keep optimistic UI state if backend is offline
    }
  };

  const handleDelete = async (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    try {
      await deleteBookingApi(id);
    } catch {
      // Ignore if already deleted
    }
  };

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchesStatus =
        statusFilter === "all" || b.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        b.guestName.toLowerCase().includes(q) ||
        b.brandName.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [bookings, statusFilter, search]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
          Inquiries &amp; Bookings
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
          Table Bookings
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Review, confirm, or cancel guest table reservations across all venues.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-2xs">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer ${statusFilter === tab
                ? "bg-[#FAF2E1] text-[#855D19] border border-[#C99A3D]/40 font-semibold"
                : "bg-[#FAF8F4] text-stone-600 border border-stone-200 hover:text-[#1A1D24]"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1A1D24] sm:w-64 focus-within:border-[#C99A3D] focus-within:bg-white">
          <Search className="h-4 w-4 text-stone-400 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guest or venue..."
            className="w-full bg-transparent outline-none placeholder:text-stone-400 text-sm"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EFEAE0] bg-[#FAF8F4] text-xs font-bold uppercase tracking-[0.08em] text-gray-600">
              <tr>
                <th className="px-5 py-3.5">Booking</th>
                <th className="px-5 py-3.5">Venue</th>
                <th className="px-5 py-3.5">Date &amp; Time</th>
                <th className="px-5 py-3.5">Party</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EDE4]">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-[#FAF8F4]/70 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-900">{b.guestName}</p>
                    <p className="text-xs text-gray-600">
                      {b.id} • {b.guestPhone}
                    </p>
                  </td>
                  <td className="px-5 py-4 font-medium text-gray-800">{b.brandName}</td>
                  <td className="px-5 py-4 text-gray-700">
                    {b.date} <span className="text-gray-400">at</span> {b.time}
                  </td>
                  <td className="px-5 py-4 text-gray-700">{b.partySize} guests</td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-medium capitalize ${b.status === "confirmed"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : b.status === "pending"
                          ? "bg-[#FAF2E1] text-[#855D19] border border-[#C99A3D]/35"
                          : "bg-rose-50 text-rose-700 border border-rose-200"
                        }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      {b.status !== "confirmed" && (
                        <button
                          type="button"
                          onClick={() => updateStatus(b.id, "confirmed")}
                          className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                          title="Confirm booking"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                      )}
                      {b.status !== "cancelled" && (
                        <button
                          type="button"
                          onClick={() => updateStatus(b.id, "cancelled")}
                          className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100 cursor-pointer"
                          title="Cancel booking"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(b.id)}
                        className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100 cursor-pointer"
                        title="Delete booking"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-sm text-gray-500"
                  >
                    Loading bookings from MySQL...
                  </td>
                </tr>
              ) : filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-sm text-gray-500"
                  >
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
