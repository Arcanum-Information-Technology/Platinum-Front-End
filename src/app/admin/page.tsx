import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CalendarCheck,
  Clock,
  Layers,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import {
  fetchBookings,
  fetchBrands,
  fetchCorporateProfile,
  fetchInquiries,
} from "@/lib/api";

export default async function AdminDashboardPage() {
  const [brands, bookings, inquiries, corporate] = await Promise.all([
    fetchBrands(),
    fetchBookings(),
    fetchInquiries(),
    fetchCorporateProfile(),
  ]);

  const pendingBookings = bookings.filter(
    (b) => b.status === "pending"
  ).length;
  const openInquiries = inquiries.filter(
    (i) => i.status !== "responded"
  ).length;

  const stats = [
    {
      label: "Portfolio Brands",
      value: brands.length.toString(),
      sub: "Active dining concepts",
      icon: Layers,
      href: "/admin/brands",
    },
    {
      label: "Pending Bookings",
      value: pendingBookings.toString(),
      sub: `${bookings.length} total reservations`,
      icon: CalendarCheck,
      href: "/admin/bookings",
    },
    {
      label: "Open Inquiries",
      value: openInquiries.toString(),
      sub: `${inquiries.length} total inquiries`,
      icon: MessageSquare,
      href: "/admin/inquiries",
    },
    {
      label: "Corporate Status",
      value: corporate?.isLiveAcceptingBookings ? "Live" : "Paused",
      sub: corporate?.city ? `${corporate.city} HQ` : "Profile configured",
      icon: Building2,
      href: "/admin/corporate-overview",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
            Executive Overview
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Monitor reservations, franchise leads, and brand portfolio content across the UAE.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/corporate-overview"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19] transition-colors shadow-2xs"
          >
            <Sparkles className="h-4 w-4 text-[#855D19]" />
            Edit Corporate Profile
          </Link>
          <Link
            href="/admin/brands"
            className="inline-flex items-center gap-2 rounded-lg bg-[#9C7024] px-4 py-2 text-sm font-semibold text-white hover:bg-[#855D19] transition-colors shadow-2xs"
          >
            Manage Brands
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-2xl border border-[#E6DFD3] bg-white p-5 shadow-2xs hover:border-[#C99A3D] transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-gray-600">
                  {stat.label}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FAF2E1] text-[#855D19] group-hover:bg-[#9C7024] group-hover:text-white transition-colors">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-gray-600 flex items-center justify-between">
                <span>{stat.sub}</span>
                <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-[#855D19] transition-colors" />
              </p>
            </Link>
          );
        })}
      </div>

      {/* Two-Column Activity */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Recent Table Bookings */}
        <section className="lg:col-span-3 rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-2xs">
          <div className="flex items-center justify-between pb-4 border-b border-[#EFEAE0]">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Recent Table Bookings
              </h2>
              <p className="text-xs text-gray-600">
                Latest reservation requests across portfolio venues
              </p>
            </div>
            <Link
              href="/admin/bookings"
              className="text-xs font-semibold text-[#855D19] hover:text-[#9C7024]"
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
                      <span className="text-xs text-gray-500">
                        {booking.id}
                      </span>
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
                    {booking.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Recent Inquiries */}
        <section className="lg:col-span-2 rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-2xs">
          <div className="flex items-center justify-between pb-4 border-b border-[#EFEAE0]">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Latest Inquiries
              </h2>
              <p className="text-xs text-gray-600">
                Franchise, catering &amp; press
              </p>
            </div>
            <Link
              href="/admin/inquiries"
              className="text-xs font-semibold text-[#855D19] hover:text-[#9C7024]"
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
                  href={`/admin/inquiries?tab=${inq.type}`}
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
    </div>
  );
}
