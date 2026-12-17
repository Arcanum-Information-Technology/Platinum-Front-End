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
