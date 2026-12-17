import type { BookingStatus } from "@/lib/adminTypes";

export const BOOKING_STATUS_OPTIONS: Array<{
  value: BookingStatus;
  label: string;
}> = [
  { value: "pending", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export const BOOKING_STATUS_STYLES: Record<
  BookingStatus,
  { dot: string; select: string }
> = {
  pending: {
    dot: "bg-[#D4AF37]",
    select: "border-[#C99A3D]/60 bg-[#FAF2E1] text-[#7A5312] focus:border-[#9C7024]",
  },
  contacted: {
    dot: "bg-sky-500",
    select: "border-sky-300 bg-sky-50 text-sky-700 focus:border-sky-500",
  },
  confirmed: {
    dot: "bg-emerald-500",
    select: "border-emerald-300 bg-emerald-50 text-emerald-700 focus:border-emerald-500",
  },
  completed: {
    dot: "bg-indigo-500",
    select: "border-indigo-300 bg-indigo-50 text-indigo-700 focus:border-indigo-500",
  },
  cancelled: {
    dot: "bg-red-500",
    select: "border-red-300 bg-red-50 text-red-700 focus:border-red-500",
  },
};

export function formatBookingDateParts(raw: string) {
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
