"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Search, X } from "lucide-react";
import type { AdminBooking, BookingStatus } from "@/lib/adminTypes";
import {
  deleteBookingApi,
  fetchBookings,
  updateBookingStatusApi,
} from "@/lib/api";
import { BookingsTable } from "@/components/admin/bookings/BookingsTable";
import { BookingDetailModal } from "@/components/admin/bookings/BookingDetailModal";
import { DeleteConfirmModal } from "@/components/admin/DeleteConfirmModal";

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>(
    "all"
  );
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [selected, setSelected] = useState<AdminBooking | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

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
      return matchesStatus && matchesSearch;
    });
  }, [bookings, statusFilter, search]);

  return (
    <div className="space-y-6">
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

      <BookingsTable
        bookings={filtered}
        loading={loading}
        onStatusChange={updateStatus}
        onSelect={setSelected}
        onDelete={(id) => setPendingDeleteId(id)}
      />

      {selected && (
        <BookingDetailModal
          booking={selected}
          onClose={() => setSelected(null)}
          onStatusChange={updateStatus}
          onDelete={(id) => setPendingDeleteId(id)}
        />
      )}

      <DeleteConfirmModal
        open={Boolean(pendingDeleteId)}
        title="Delete Table Booking"
        description="Are you sure you want to delete this table booking? This action cannot be undone."
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId) {
            handleDelete(pendingDeleteId);
            setPendingDeleteId(null);
          }
        }}
      />
    </div>
  );
}
