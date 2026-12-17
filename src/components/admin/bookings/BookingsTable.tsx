import { Calendar, Trash2 } from "lucide-react";
import type { AdminBooking, BookingStatus } from "@/lib/adminTypes";
import {
  BOOKING_STATUS_OPTIONS,
  formatBookingDateParts,
} from "./bookingHelpers";

interface BookingsTableProps {
  bookings: AdminBooking[];
  loading: boolean;
  onStatusChange: (id: string, status: BookingStatus) => void;
  onSelect: (booking: AdminBooking) => void;
  onDelete: (id: string) => void;
}

export function BookingsTable({
  bookings,
  loading,
  onStatusChange,
  onSelect,
  onDelete,
}: BookingsTableProps) {
  return (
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
            ) : bookings.length === 0 ? (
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
              bookings.map((b) => {
                const { dateLabel, timeLabel } = formatBookingDateParts(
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
                              : b.status === "cancelled"
                              ? "bg-red-500"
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
                          onStatusChange(b.id, e.target.value as BookingStatus)
                        }
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold outline-none cursor-pointer ${
                          b.status === "cancelled"
                            ? "border-red-300 bg-red-50 text-red-700 focus:border-red-500"
                            : "border-gray-300 bg-[#FAF8F4] text-gray-800 focus:border-[#C99A3D] focus:bg-white"
                        }`}
                      >
                        {BOOKING_STATUS_OPTIONS.map((opt) => (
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
                          onClick={() => onSelect(b)}
                          className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19] cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(b.id)}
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
  );
}
