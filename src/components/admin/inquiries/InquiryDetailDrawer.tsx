import { Mail, Phone, Trash2, X } from "lucide-react";
import type { AdminInquiry, InquiryStatus } from "@/lib/adminTypes";
import {
  getInquiryStatusOptions,
  parseInquiryMessage,
} from "./inquiryHelpers";

interface InquiryDetailDrawerProps {
  inquiry: AdminInquiry;
  onClose: () => void;
  onStatusChange: (id: string, status: InquiryStatus) => void;
  onDelete: (id: string) => void;
}

export function InquiryDetailDrawer({
  inquiry,
  onClose,
  onStatusChange,
  onDelete,
}: InquiryDetailDrawerProps) {
  const { fields, notes } = parseInquiryMessage(inquiry.message);

  const notesLabel =
    inquiry.type === "franchise"
      ? "Message / Business Background"
      : inquiry.type === "catering"
      ? "Additional Requirements"
      : "Message";

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/35 backdrop-blur-xs">
      <div className="h-full w-full max-w-xl overflow-y-auto border-l border-[#E6DFD3] bg-white p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#EFEAE0] pb-5">
          <div>
            <span className="rounded-full bg-[#FAF2E1] border border-[#C99A3D]/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#855D19]">
              {inquiry.type}
            </span>
            <h3 className="mt-2.5 text-xl font-bold text-gray-900">
              {inquiry.subject}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              {inquiry.id}
              {inquiry.createdAt ? ` • Submitted ${inquiry.createdAt}` : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm text-gray-700">
          {/* Contact & Primary Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4">
            <div className="space-y-0.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                Full Name
              </p>
              <p className="text-sm font-semibold text-gray-900 break-words">
                {inquiry.name}
              </p>
            </div>

            <div className="space-y-0.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                Email Address
              </p>
              <a
                href={`mailto:${inquiry.email}?subject=${encodeURIComponent(
                  `Re: ${inquiry.subject}`
                )}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#855D19] underline hover:text-[#9C7024] break-all"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                {inquiry.email}
              </a>
            </div>

            <div className="space-y-0.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                Phone / Mobile
              </p>
              {inquiry.phone ? (
                <a
                  href={`tel:${inquiry.phone}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#855D19] underline hover:text-[#9C7024] break-all"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  {inquiry.phone}
                </a>
              ) : (
                <p className="text-sm text-gray-400">Not provided</p>
              )}
            </div>

            {inquiry.type === "franchise" && inquiry.meta && (
              <div className="space-y-0.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                  Preferred Brand
                </p>
                <p className="text-sm font-medium text-[#855D19] break-words">
                  {inquiry.meta}
                </p>
              </div>
            )}

            {inquiry.type === "contact" && inquiry.subject && (
              <div className="space-y-0.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                  Subject
                </p>
                <p className="text-sm font-medium text-gray-900 break-words">
                  {inquiry.subject}
                </p>
              </div>
            )}
          </div>

          {/* Structured Form Fields (e.g. Catering event details) */}
          {fields.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4">
              {fields.map((field) => (
                <div
                  key={`${field.label}-${field.value}`}
                  className="space-y-0.5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                    {field.label}
                  </p>
                  <p className="text-sm font-medium text-gray-900 break-words">
                    {field.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Message / Additional Requirements */}
          {notes && (
            <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                {notesLabel}
              </p>
              <p className="text-sm leading-relaxed text-gray-800 whitespace-pre-wrap break-words">
                {notes}
              </p>
            </div>
          )}
        </div>

        <div className="pt-5 border-t border-[#EFEAE0] space-y-4">
          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-600">
              Update Status
            </p>
            <div className="flex flex-wrap gap-2">
              {getInquiryStatusOptions(inquiry.type, inquiry.status).map(
                (opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onStatusChange(inquiry.id, opt.value)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer border ${
                      inquiry.status === opt.value
                        ? "bg-[#9C7024] text-white border-[#9C7024]"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#F4EFE6]">
            <a
              href={`mailto:${inquiry.email}?subject=${encodeURIComponent(
                `Re: ${inquiry.subject}`
              )}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C99A3D]/45 bg-[#FAF2E1] px-3.5 py-2 text-xs font-semibold text-[#855D19] hover:bg-[#EFE2C6]"
            >
              <Mail className="h-3.5 w-3.5" />
              Send Email
            </a>
            <button
              type="button"
              onClick={() => onDelete(inquiry.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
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
