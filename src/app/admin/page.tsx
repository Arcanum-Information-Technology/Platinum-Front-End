"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  FileText,
  Layers,
  MessageSquare,
} from "lucide-react";
import type { AdminBooking, AdminInquiry } from "@/lib/adminTypes";
import {
  fetchBookings,
  fetchBrands,
  fetchInquiries,
  fetchPages,
} from "@/lib/api";
import { DashboardActivityPanels } from "@/components/admin/dashboard/DashboardActivityPanels";

export default function AdminDashboardPage() {
  const [brands, setBrands] = useState<Awaited<ReturnType<typeof fetchBrands>>>([]);
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [pages, setPages] = useState<Awaited<ReturnType<typeof fetchPages>>>([]);

  useEffect(() => {
    Promise.all([
      fetchBrands(),
      fetchBookings(),
      fetchInquiries(),
      fetchPages(),
    ]).then(([br, bk, inq, pg]) => {
      setBrands(br);
      setBookings(bk);
      setInquiries(inq);
      setPages(pg);
    });
  }, []);

  const pendingBookings = bookings.filter(
    (b) => b.status === "pending"
  ).length;
  const openInquiries = inquiries.filter(
    (i) => i.status === "new" || i.status === "in_review"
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
      label: "CMS Pages",
      value: pages.length.toString(),
      sub: "Published & editable",
      icon: FileText,
      href: "/admin/pages",
    },
  ];

  return (
    <div className="space-y-8">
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
            href="/admin/pages"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19] transition-colors shadow-2xs"
          >
            <FileText className="h-4 w-4 text-[#855D19]" />
            Pages &amp; Sections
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

      <DashboardActivityPanels bookings={bookings} inquiries={inquiries} />
    </div>
  );
}
