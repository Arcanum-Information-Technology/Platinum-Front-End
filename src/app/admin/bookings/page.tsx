"use client";

import { useEffect, useMemo, useState } from "react";
import { Calendar, Check, CheckCircle2, Mail, Search, Trash2, X } from "lucide-react";
import type { AdminBooking, BookingStatus } from "@/lib/adminTypes";
import {
  deleteBookingApi,
  fetchBookings,
  updateBookingStatusApi,
} from "@/lib/api";

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>(
    "all"
  );
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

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
    setNotice("Inquiry deleted successfully.");
    setTimeout(() => setNotice(null), 3500);
    try {
      await deleteBookingApi(id);
    } catch {
      // Ignore if already deleted
    }
  };

  const counts = useMemo(() => {
    return {
      all: bookings.length,
      pending: bookings.filter((b) => b.status === "pending").length,
      confirmed: bookings.filter((b) => b.status === "confirmed").length,
    };
  }, [bookings]);

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchesStatus =
        statusFilter === "all" || b.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        b.guestName.toLowerCase().includes(q) ||
        b.guestEmail.toLowerCase().includes(q) ||
        b.guestPhone.toLowerCase().includes(q) ||
        b.brandName.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [bookings, statusFilter, search]);

  return (
    <div className="space-y-6">
      {/* Optional Success Banner */}
      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {notice}
          </span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-emerald-600 hover:text-emerald-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Header + Filter Pills */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Table Reservations
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Review and manage guest table bookings across Shakespeare, Otantik, and Chinese Connection
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${statusFilter === "all"
              ? "bg-[#D4AF37] text-gray-950 shadow-xs"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
          >
            All ({counts.all})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("pending")}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${statusFilter === "pending"
              ? "bg-[#D4AF37] text-gray-950 shadow-xs"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
          >
            New / Unread ({counts.pending})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("confirmed")}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${statusFilter === "confirmed"
              ? "bg-[#D4AF37] text-gray-950 shadow-xs"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
          >
            Confirmed ({counts.confirmed})
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-2xs">
        <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm text-gray-900 sm:w-80 focus-within:border-[#C99A3D] focus-within:bg-white">
          <Search className="h-4 w-4 text-gray-500 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, phone, venue..."
            className="w-full bg-transparent outline-none placeholder:text-gray-500 text-sm"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EFEAE0] bg-[#FAF8F4] text-xs font-bold uppercase tracking-[0.08em] text-gray-600">
              <tr>
                <th className="px-5 py-3.5">Guest Name</th>
                <th className="px-5 py-3.5">Venue / Brand</th>
                <th className="px-5 py-3.5">Reservation Details</th>
                <th className="px-5 py-3.5">Date Received</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EDE4]">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    Loading reservations from MySQL...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-14 text-center">
                    <div className="flex flex-col items-center gap-2 text-gray-500">
                      <Calendar className="h-7 w-7 text-gray-400" />
                      <p className="text-sm font-medium">
                        No table reservation inquiries received yet.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((b) => (
                  <tr
                    key={b.id}
                    className="hover:bg-[#FAF8F4]/70 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-900">
                        {b.guestName}
                      </p>
                      <p className="text-xs text-gray-600">
                        {b.guestPhone} •{" "}
                        <a
                          href={`mailto:${b.guestEmail}?subject=${encodeURIComponent(
                            `Table Reservation — ${b.brandName}`
                          )}`}
                          className="text-[#855D19] underline hover:text-[#9C7024]"
                        >
                          {b.guestEmail}
                        </a>
                      </p>
                    </td>
                    <td className="px-5 py-4 font-medium text-gray-800">
                      {b.brandName}
                    </td>
                    <td className="px-5 py-4 text-gray-700 max-w-xs">
                      <p className="text-xs font-medium text-gray-800">
                        {b.date} • {b.time} ({b.partySize} guests)
                      </p>
                      {b.specialRequest && (
                        <p className="mt-0.5 text-xs text-gray-500 line-clamp-2">
                          {b.specialRequest}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-600">
                      {b.createdAt}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${b.status === "confirmed"
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                          : b.status === "pending"
                            ? "bg-[#FAF2E1] text-[#7A5312] border border-[#C99A3D]/40"
                            : "bg-rose-50 text-rose-800 border border-rose-200"
                          }`}
                      >
                        {b.status === "pending" ? "New" : b.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <a
                          href={`mailto:${b.guestEmail}?subject=${encodeURIComponent(
                            `Table Reservation — ${b.brandName}`
                          )}`}
                          className="rounded-lg border border-[#C99A3D]/40 bg-[#FAF2E1] p-1.5 text-[#855D19] hover:bg-[#EFE2C6]"
                          title={`Email ${b.guestEmail}`}
                        >
                          <Mail className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={`mailto:${b.guestEmail}?subject=${encodeURIComponent(
                            `Table Reservation — ${b.brandName}`
                          )}`}
                          className="rounded-lg border border-[#C99A3D]/40 bg-[#FAF2E1] p-1.5 text-[#855D19] hover:bg-[#EFE2C6]"
                          title={`Email ${b.guestEmail}`}
                        >
                          <Mail className="h-3.5 w-3.5" />
                        </a>
                        {b.status !== "confirmed" && (
                          <button
                            type="button"
                            onClick={() => updateStatus(b.id, "confirmed")}
                            className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                            title="Confirm reservation"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        )}
                        {b.status !== "cancelled" && (
                          <button
                            type="button"
                            onClick={() => updateStatus(b.id, "cancelled")}
                            className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100 cursor-pointer"
                            title="Cancel reservation"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(b.id)}
                          className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100 cursor-pointer"
                          title="Delete reservation"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
