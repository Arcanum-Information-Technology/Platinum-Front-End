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

export const INQUIRY_STATUS_STYLES: Record<
  InquiryStatus,
  { dot: string; select: string }
> = {
  new: {
    dot: "bg-[#D4AF37]",
    select: "border-[#C99A3D]/60 bg-[#FAF2E1] text-[#7A5312] focus:border-[#9C7024]",
  },
  in_review: {
    dot: "bg-sky-500",
    select: "border-sky-300 bg-sky-50 text-sky-700 focus:border-sky-500",
  },
  contacted: {
    dot: "bg-sky-500",
    select: "border-sky-300 bg-sky-50 text-sky-700 focus:border-sky-500",
  },
  discovery_call: {
    dot: "bg-purple-500",
    select: "border-purple-300 bg-purple-50 text-purple-700 focus:border-purple-500",
  },
  responded: {
    dot: "bg-emerald-500",
    select: "border-emerald-300 bg-emerald-50 text-emerald-700 focus:border-emerald-500",
  },
  approved: {
    dot: "bg-emerald-500",
    select: "border-emerald-300 bg-emerald-50 text-emerald-700 focus:border-emerald-500",
  },
  resolved: {
    dot: "bg-emerald-500",
    select: "border-emerald-300 bg-emerald-50 text-emerald-700 focus:border-emerald-500",
  },
  declined: {
    dot: "bg-red-500",
    select: "border-red-300 bg-red-50 text-red-700 focus:border-red-500",
  },
  archived: {
    dot: "bg-slate-400",
    select: "border-slate-300 bg-slate-100 text-slate-700 focus:border-slate-500",
  },
};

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

export interface ParsedInquiryContent {
  fields: Array<{ label: string; value: string }>;
  notes: string;
}

export function parseInquiryMessage(raw: string): ParsedInquiryContent {
  const trimmed = raw.trim();
  if (!trimmed) return { fields: [], notes: "" };

  // Also split inline "Key: Value" pairs in case newlines were collapsed in storage
  const normalized = trimmed.replace(
    /\s+(?=(?:Company|Event Type|Event Date|Estimated Guests|Location|Additional Requirements|Preferred Brand|Subject|Message|Notes):)/gi,
    "\n"
  );

  const lines = normalized
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const fields: Array<{ label: string; value: string }> = [];
  const noteLines: string[] = [];

  for (const line of lines) {
    const match = line.match(/^([A-Za-z0-9 /&()-]{2,36}):\s*(.+)$/);
    if (match) {
      const label = match[1].trim();
      const value = match[2].trim();
      if (/^(additional requirements|notes|message|comments?)$/i.test(label)) {
        noteLines.push(value);
      } else {
        fields.push({ label, value });
      }
    } else {
      noteLines.push(line);
    }
  }

  return {
    fields,
    notes: noteLines.join("\n"),
  };
}
