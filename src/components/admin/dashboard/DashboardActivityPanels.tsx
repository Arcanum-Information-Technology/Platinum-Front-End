import Link from "next/link";
import { Clock } from "lucide-react";
import type { AdminBooking, AdminInquiry } from "@/lib/adminTypes";

interface DashboardActivityPanelsProps {
  bookings: AdminBooking[];
  inquiries: AdminInquiry[];
}

const INQUIRY_ROUTE: Record<AdminInquiry["type"], string> = {
  franchise: "/admin/franchise-inquiries",
  catering: "/admin/catering-inquiries",
  contact: "/admin/contact-messages",
};

export function DashboardActivityPanels({
  bookings,
  inquiries,
}: DashboardActivityPanelsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <section className="min-w-0 lg:col-span-3 rounded-2xl border border-[#E6DFD3] bg-white p-4 sm:p-6 shadow-2xs">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#EFEAE0]">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              Recent Table Bookings
            </h2>
            <p className="text-xs text-gray-600">
              Latest reservation requests across portfolio venues
            </p>
          </div>
          <Link
            href="/admin/bookings"
            className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#855D19] hover:text-[#9C7024]"
          >
            View all →
          </Link>
        </div>

        <div className="mt-4 divide-y divide-[#F2EDE4]">
          {bookings.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-500">
              No table bookings in the database yet.
            </p>
          ) : (
            bookings.slice(0, 4).map((booking) => (
              <div
                key={booking.id}
                className="flex items-center justify-between gap-4 py-3.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                      {booking.guestName}
                    </p>
                    <span className="text-xs text-gray-500">{booking.id}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-gray-600 truncate">
                    {booking.brandName} • {booking.partySize} guests •{" "}
                    {booking.date} at {booking.time}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                    booking.status === "confirmed"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : booking.status === "pending"
                      ? "bg-[#FAF2E1] text-[#7A5312] border border-[#C99A3D]/40"
                      : "bg-rose-50 text-rose-800 border border-rose-200"
                  }`}
                >
                  {booking.status === "pending" ? "New" : booking.status}
                </span>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="min-w-0 lg:col-span-2 rounded-2xl border border-[#E6DFD3] bg-white p-4 sm:p-6 shadow-2xs">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#EFEAE0]">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              Latest Inquiries
            </h2>
            <p className="text-xs text-gray-600">
              Franchise, catering &amp; press
            </p>
          </div>
          <Link
            href="/admin/inquiries"
            className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#855D19] hover:text-[#9C7024]"
          >
            Open inbox →
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          {inquiries.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-500">
              No inquiries in the database yet.
            </p>
          ) : (
            inquiries.slice(0, 4).map((inq) => (
              <Link
                key={inq.id}
                href={INQUIRY_ROUTE[inq.type] ?? "/admin/inquiries"}
                className="block rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-3.5 hover:border-[#C99A3D] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[#FAF2E1] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#855D19] border border-[#C99A3D]/30">
                    {inq.type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="h-3 w-3" />
                    {inq.createdAt}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-gray-900 line-clamp-1">
                  {inq.subject}
                </p>
                <p className="mt-0.5 text-xs text-gray-600">
                  {inq.name} {inq.meta ? `• ${inq.meta}` : ""}
                </p>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
