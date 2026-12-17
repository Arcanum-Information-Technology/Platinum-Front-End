import { Mail, Phone, Trash2, X } from "lucide-react";
import type { AdminBooking, BookingStatus } from "@/lib/adminTypes";
import { BOOKING_STATUS_OPTIONS } from "./bookingHelpers";

interface BookingDetailModalProps {
  booking: AdminBooking;
  onClose: () => void;
  onStatusChange: (id: string, status: BookingStatus) => void;
  onDelete: (id: string) => void;
}

export function BookingDetailModal({
  booking,
  onClose,
  onStatusChange,
  onDelete,
}: BookingDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-2xl space-y-5">
        <div className="flex items-start justify-between border-b border-[#EFEAE0] pb-4">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#C99A3D]/40 bg-[#FAF2E1] px-2.5 py-0.5 text-[11px] font-bold text-[#855D19]">
              {booking.brandName}
            </span>
            <h2 className="mt-2 text-xl font-bold text-gray-900">
              {booking.guestName}
            </h2>
            <p className="text-xs text-gray-500">{booking.id}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 text-sm text-gray-700">
          <div className="flex flex-wrap gap-4 text-xs">
            <a
              href={`mailto:${booking.guestEmail}?subject=${encodeURIComponent(
                `Table Reservation — ${booking.brandName}`
              )}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#855D19] underline hover:text-[#9C7024]"
            >
              <Mail className="h-3.5 w-3.5" />
              {booking.guestEmail}
            </a>
            <a
              href={`tel:${booking.guestPhone}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#855D19] underline hover:text-[#9C7024]"
            >
              <Phone className="h-3.5 w-3.5" />
              {booking.guestPhone}
            </a>
          </div>

          <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Reservation Details
            </p>
            <p className="text-sm text-gray-800">
              {booking.specialRequest ||
                `${booking.date} • ${booking.time} (${booking.partySize} guests)`}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#EFEAE0] pt-4">
          <select
            value={booking.status}
            onChange={(e) =>
              onStatusChange(booking.id, e.target.value as BookingStatus)
            }
            className="rounded-xl border border-gray-300 bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-gray-800 outline-none focus:border-[#C99A3D]"
          >
            {BOOKING_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${booking.guestEmail}?subject=${encodeURIComponent(
                `Table Reservation — ${booking.brandName}`
              )}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C99A3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9C7024]"
            >
              <Mail className="h-3.5 w-3.5" />
              Email Guest
            </a>
            <button
              type="button"
              onClick={() => onDelete(booking.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
