import { Mail, Phone, Trash2, X } from "lucide-react";
import type { AdminInquiry, InquiryStatus } from "@/lib/adminTypes";
import { getInquiryStatusOptions } from "./inquiryHelpers";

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
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/35 backdrop-blur-xs">
      <div className="h-full w-full max-w-lg overflow-y-auto border-l border-[#E6DFD3] bg-white p-6 sm:p-7 space-y-5 shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#EFEAE0] pb-4">
          <div>
            <span className="rounded-full bg-[#FAF2E1] border border-[#C99A3D]/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#855D19]">
              {inquiry.type}
            </span>
            <h3 className="mt-2 text-lg font-bold text-gray-900">
              {inquiry.subject}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">{inquiry.id}</p>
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
          <p className="font-semibold text-gray-900">{inquiry.name}</p>
          <div className="flex flex-wrap gap-4 text-xs text-gray-600">
            <a
              href={`mailto:${inquiry.email}?subject=${encodeURIComponent(
                `Re: ${inquiry.subject}`
              )}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#855D19] underline hover:text-[#9C7024]"
            >
              <Mail className="h-3.5 w-3.5" />
              {inquiry.email}
            </a>
            {inquiry.phone && (
              <a
                href={`tel:${inquiry.phone}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#855D19] underline hover:text-[#9C7024]"
              >
                <Phone className="h-3.5 w-3.5" />
                {inquiry.phone}
              </a>
            )}
          </div>
          {inquiry.meta && (
            <p className="text-xs font-medium text-[#855D19]">{inquiry.meta}</p>
          )}
          <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 text-sm leading-relaxed text-gray-800">
            {inquiry.message}
          </div>
        </div>

        <div className="pt-4 border-t border-[#EFEAE0] space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-600">
            Update Status
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {getInquiryStatusOptions(inquiry.type, inquiry.status).map(
                (opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onStatusChange(inquiry.id, opt.value)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer border ${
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
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${inquiry.email}?subject=${encodeURIComponent(
                  `Re: ${inquiry.subject}`
                )}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C99A3D]/45 bg-[#FAF2E1] px-3 py-1.5 text-xs font-semibold text-[#855D19] hover:bg-[#EFE2C6]"
              >
                <Mail className="h-3.5 w-3.5" />
                Send Email
              </a>
              <button
                type="button"
                onClick={() => onDelete(inquiry.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
