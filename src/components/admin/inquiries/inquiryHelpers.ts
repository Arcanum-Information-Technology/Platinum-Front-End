import type { InquiryStatus, InquiryType } from "@/lib/adminTypes";

export const INQUIRY_TABS: Array<{ key: "all" | InquiryType; label: string }> = [
  { key: "all", label: "All" },
  { key: "franchise", label: "Franchise" },
  { key: "catering", label: "Catering" },
  { key: "contact", label: "Contact" },
];

const GENERAL_STATUS_OPTIONS: Array<{ value: InquiryStatus; label: string }> = [
  { value: "new", label: "New" },
  { value: "in_review", label: "In Review" },
  { value: "responded", label: "Responded" },
];

const FRANCHISE_STAGE_OPTIONS: Array<{ value: InquiryStatus; label: string }> = [
  { value: "new", label: "New" },
  { value: "in_review", label: "Under Review" },
  { value: "discovery_call", label: "Discovery Call" },
  { value: "approved", label: "Approved" },
  { value: "declined", label: "Declined" },
];

const CONTACT_STATUS_OPTIONS: Array<{ value: InquiryStatus; label: string }> = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "resolved", label: "Resolved" },
  { value: "archived", label: "Archived" },
];

export function getInquiryStatusOptions(
  type: InquiryType,
  currentStatus?: InquiryStatus
) {
  const base =
    type === "franchise"
      ? FRANCHISE_STAGE_OPTIONS
      : type === "contact"
      ? CONTACT_STATUS_OPTIONS
      : GENERAL_STATUS_OPTIONS;

  if (currentStatus && !base.some((o) => o.value === currentStatus)) {
    return [
      ...base,
      {
        value: currentStatus,
        label: currentStatus
          .replace("_", " ")
          .replace(/\b\w/g, (c) => c.toUpperCase()),
      },
    ];
  }
  return base;
}
