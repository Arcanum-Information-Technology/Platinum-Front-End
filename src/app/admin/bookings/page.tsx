"use client";

import { useEffect, useMemo, useState } from "react";
import { Calendar, CheckCircle2, Mail, Phone, Search, Trash2, X } from "lucide-react";
import type { AdminBooking, BookingStatus } from "@/lib/adminTypes";
import {
  deleteBookingApi,
  fetchBookings,
  updateBookingStatusApi,
} from "@/lib/api";

const STATUS_OPTIONS: Array<{ value: BookingStatus; label: string }> = [
  { value: "pending", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

function formatDateTimeParts(raw: string) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) {
    return { dateLabel: raw, timeLabel: "" };
  }
  return {
    dateLabel: d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    timeLabel: d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }),
  };
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>(
    "all"
  );
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [selected, setSelected] = useState<AdminBooking | null>(null);

  useEffect(() => {
    fetchBookings()
      .then(setBookings)
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
    if (selected?.id === id) {
      setSelected((prev) => (prev ? { ...prev, status } : null));
    }
    try {
      await updateBookingStatusApi(id, status);
      window.dispatchEvent(new Event("admin-counts-updated"));
    } catch {
      // Keep optimistic UI state if backend is offline
    }
  };

  const handleDelete = async (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    if (selected?.id === id) setSelected(null);
    setNotice("Inquiry deleted successfully.");
    setTimeout(() => setNotice(null), 3500);
    try {
      await deleteBookingApi(id);
      window.dispatchEvent(new Event("admin-counts-updated"));
    } catch {
      // Ignore if already deleted
    }
  };

  const counts = useMemo(() => {
    return {
      all: bookings.length,
      pending: bookings.filter((b) => b.status === "pending").length,
      contacted: bookings.filter((b) => b.status === "contacted").length,
      confirmed: bookings.filter((b) => b.status === "confirmed").length,
      completed: bookings.filter((b) => b.status === "completed").length,
      cancelled: bookings.filter((b) => b.status === "cancelled").length,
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
      return matchesStatus && matchesQuery(b, q, matchesSearch);
    });
  }, [bookings, statusFilter, search]);

  return (
    <div className="space-y-6">
      {/* Success Banner */}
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
          {(
            [
              { key: "all", label: `All (${counts.all})` },
              { key: "pending", label: `New / Unread (${counts.pending})` },
              { key: "contacted", label: `Contacted (${counts.contacted})` },
              { key: "confirmed", label: `Confirmed (${counts.confirmed})` },
              { key: "completed", label: `Completed (${counts.completed})` },
              { key: "cancelled", label: `Cancelled (${counts.cancelled})` },
            ] as const
          ).map((pill) => (
            <button
              key={pill.key}
              type="button"
              onClick={() => setStatusFilter(pill.key)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter === pill.key
                  ? "bg-[#D4AF37] text-gray-950 shadow-xs font-bold"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {pill.label}
            </button>
          ))}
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
                filtered.map((b) => {
                  const { dateLabel, timeLabel } = formatDateTimeParts(
                    b.createdAt
                  );
                  return (
                    <tr
                      key={b.id}
                      className="hover:bg-[#FAF8F4]/70 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                              b.status === "pending"
                                ? "bg-[#D4AF37]"
                                : b.status === "confirmed"
                                ? "bg-emerald-500"
                                : "bg-gray-300"
                            }`}
                          />
                          <div>
                            <p className="font-semibold text-gray-900">
                              {b.guestName}
                            </p>
                            <p className="text-xs text-gray-600">
                              <a
                                href={`mailto:${b.guestEmail}?subject=${encodeURIComponent(
                                  `Table Reservation — ${b.brandName}`
                                )}`}
                                className="text-[#855D19] hover:underline"
                              >
                                {b.guestEmail}
                              </a>{" "}
                              •{" "}
                              <a
                                href={`tel:${b.guestPhone}`}
                                className="text-[#855D19] hover:underline"
                              >
                                {b.guestPhone}
                              </a>
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center rounded-full border border-[#C99A3D]/40 bg-[#FAF2E1] px-3 py-1 text-xs font-semibold text-[#855D19]">
                          {b.brandName}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-700 max-w-xs">
                        <p className="text-sm text-gray-800 line-clamp-2">
                          {b.specialRequest ||
                            `${b.date} • ${b.time} (${b.partySize} guests)`}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-xs text-gray-600">
                        <p className="font-medium text-gray-800">{dateLabel}</p>
                        {timeLabel && (
                          <p className="text-gray-500">{timeLabel}</p>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <select
                          value={b.status}
                          onChange={(e) =>
                            updateStatus(b.id, e.target.value as BookingStatus)
                          }
                          className="rounded-lg border border-gray-300 bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-semibold text-gray-800 outline-none focus:border-[#C99A3D] focus:bg-white cursor-pointer"
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelected(b)}
                            className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19] cursor-pointer"
                          >
                            View
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(b.id)}
                            className="rounded-lg p-1.5 text-gray-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                            title="Delete reservation"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Reservation Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between border-b border-[#EFEAE0] pb-4">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#C99A3D]/40 bg-[#FAF2E1] px-2.5 py-0.5 text-[11px] font-bold text-[#855D19]">
                  {selected.brandName}
                </span>
                <h2 className="mt-2 text-xl font-bold text-gray-900">
                  {selected.guestName}
                </h2>
                <p className="text-xs text-gray-500">{selected.id}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex flex-wrap gap-4 text-xs">
                <a
                  href={`mailto:${selected.guestEmail}?subject=${encodeURIComponent(
                    `Table Reservation — ${selected.brandName}`
                  )}`}
                  className="inline-flex items-center gap-1.5 font-medium text-[#855D19] underline hover:text-[#9C7024]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {selected.guestEmail}
                </a>
                <a
                  href={`tel:${selected.guestPhone}`}
                  className="inline-flex items-center gap-1.5 font-medium text-[#855D19] underline hover:text-[#9C7024]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {selected.guestPhone}
                </a>
              </div>

              <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Reservation Details
                </p>
                <p className="text-sm text-gray-800">
                  {selected.specialRequest ||
                    `${selected.date} • ${selected.time} (${selected.partySize} guests)`}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#EFEAE0] pt-4">
              <select
                value={selected.status}
                onChange={(e) =>
                  updateStatus(selected.id, e.target.value as BookingStatus)
                }
                className="rounded-xl border border-gray-300 bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-gray-800 outline-none focus:border-[#C99A3D]"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${selected.guestEmail}?subject=${encodeURIComponent(
                    `Table Reservation — ${selected.brandName}`
                  )}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#C99A3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9C7024]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email Guest
                </a>
                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function matchesQuery(_b: AdminBooking, _q: string, matches: boolean) {
  return matches;
}
