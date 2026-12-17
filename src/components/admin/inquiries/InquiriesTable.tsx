import { MessageSquare, Trash2 } from "lucide-react";
import type { AdminInquiry, InquiryStatus } from "@/lib/adminTypes";
import { getInquiryStatusOptions } from "./inquiryHelpers";

interface InquiriesTableProps {
  inquiries: AdminInquiry[];
  loading: boolean;
  onStatusChange: (id: string, status: InquiryStatus) => void;
  onSelect: (inquiry: AdminInquiry) => void;
  onDelete: (id: string) => void;
}

export function InquiriesTable({
  inquiries,
  loading,
  onStatusChange,
  onSelect,
  onDelete,
}: InquiriesTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#EFEAE0] bg-[#FAF8F4] text-xs font-bold uppercase tracking-[0.08em] text-gray-600">
            <tr>
              <th className="px-6 py-4">Sender</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Subject &amp; Details</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2EDE4]">
            {loading ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-14 text-center text-sm text-gray-500"
                >
                  Loading inquiries from MySQL...
                </td>
              </tr>
            ) : inquiries.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-14 text-center">
                  <div className="flex flex-col items-center gap-2 text-gray-500">
                    <MessageSquare className="h-7 w-7 text-gray-400" />
                    <p className="text-sm font-medium">
                      No inquiries found in this category.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              inquiries.map((inq) => (
                <tr
                  key={inq.id}
                  className="hover:bg-[#FAF8F4]/70 transition-colors"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                          inq.status === "new"
                            ? "bg-[#D4AF37]"
                            : inq.status === "responded" ||
                              inq.status === "approved" ||
                              inq.status === "resolved"
                            ? "bg-emerald-500"
                            : inq.status === "declined"
                            ? "bg-red-500"
                            : "bg-sky-500"
                        }`}
                      />
                      <div>
                        <p className="font-semibold text-gray-900">
                          {inq.name}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-600">
                          <a
                            href={`mailto:${inq.email}?subject=${encodeURIComponent(
                              `Re: ${inq.subject}`
                            )}`}
                            className="text-[#855D19] hover:underline"
                          >
                            {inq.email}
                          </a>
                          {inq.phone && (
                            <>
                              {" "}
                              •{" "}
                              <a
                                href={`tel:${inq.phone}`}
                                className="text-[#855D19] hover:underline"
                              >
                                {inq.phone}
                              </a>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <span className="inline-flex items-center rounded-full border border-[#C99A3D]/40 bg-[#FAF2E1] px-3 py-1 text-xs font-semibold capitalize text-[#855D19]">
                      {inq.type}
                    </span>
                  </td>

                  <td className="px-6 py-5 max-w-sm">
                    <p className="font-medium text-gray-900 line-clamp-1">
                      {inq.subject}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500 line-clamp-1">
                      {inq.message}
                    </p>
                  </td>

                  <td className="px-6 py-5 text-xs text-gray-600 whitespace-nowrap">
                    {inq.createdAt}
                  </td>

                  <td className="px-6 py-5">
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        onStatusChange(inq.id, e.target.value as InquiryStatus)
                      }
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold outline-none cursor-pointer ${
                        inq.status === "declined"
                          ? "border-red-300 bg-red-50 text-red-700 focus:border-red-500"
                          : "border-gray-300 bg-[#FAF8F4] text-gray-800 focus:border-[#C99A3D] focus:bg-white"
                      }`}
                    >
                      {getInquiryStatusOptions(inq.type, inq.status).map(
                        (opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        )
                      )}
                    </select>
                  </td>

                  <td className="px-6 py-5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelect(inq)}
                        className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19] cursor-pointer"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(inq.id)}
                        className="rounded-lg p-1.5 text-gray-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                        title="Delete inquiry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
