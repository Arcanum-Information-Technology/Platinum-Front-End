export const ACTIVITY_ACTION_OPTIONS = [
  { value: "all", label: "All Actions" },
  { value: "login", label: "login" },
  { value: "logout", label: "logout" },
  { value: "inquiry_submitted", label: "inquiry_submitted" },
  { value: "inquiry_updated", label: "inquiry_updated" },
  { value: "message_deleted", label: "message_deleted" },
  { value: "booking_submitted", label: "booking_submitted" },
  { value: "booking_updated", label: "booking_updated" },
  { value: "brand_created", label: "brand_created" },
  { value: "brand_updated", label: "brand_updated" },
  { value: "brand_deleted", label: "brand_deleted" },
  { value: "page_created", label: "page_created" },
  { value: "page_updated", label: "page_updated" },
];

export function formatActivityTimestamp(iso: string): {
  exact: string;
  relative: string;
} {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return { exact: iso, relative: "" };

  const exact = date.toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 60) return { exact, relative: "just now" };
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) {
    return { exact, relative: `${mins} minute${mins === 1 ? "" : "s"} ago` };
  }
  const hours = Math.floor(mins / 60);
  if (hours < 24) {
    return { exact, relative: `${hours} hour${hours === 1 ? "" : "s"} ago` };
  }
  const days = Math.floor(hours / 24);
  return { exact, relative: `${days} day${days === 1 ? "" : "s"} ago` };
}
