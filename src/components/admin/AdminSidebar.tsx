"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { ADMIN_NAV_SECTIONS } from "./adminNav";
import { useAdminAuth } from "./AdminAuthContext";
import { hasAnyPermission } from "@/lib/rbac";
import { fetchBookings, fetchInquiries } from "@/lib/api";

interface AdminSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function SidebarNav({ onCloseMobile }: { onCloseMobile: () => void }) {
  const user = useAdminAuth();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab");
  const [counts, setCounts] = useState<Record<string, number>>({});

  const loadCounts = useCallback(async () => {
    const [bookings, inquiries] = await Promise.all([
      fetchBookings(),
      fetchInquiries(),
    ]);

    setCounts({
      "/admin/bookings": bookings.filter((b) => b.status === "pending").length,
      "/admin/inquiries?tab=franchise": inquiries.filter(
        (i) => i.type === "franchise" && i.status === "new"
      ).length,
      "/admin/inquiries?tab=catering": inquiries.filter(
        (i) => i.type === "catering" && i.status === "new"
      ).length,
      "/admin/inquiries?tab=contact": inquiries.filter(
        (i) => i.type === "contact" && i.status === "new"
      ).length,
    });
  }, []);

  useEffect(() => {
    loadCounts();
    const interval = setInterval(loadCounts, 15000);
    const onUpdate = () => loadCounts();
    window.addEventListener("admin-counts-updated", onUpdate);
    return () => {
      clearInterval(interval);
      window.removeEventListener("admin-counts-updated", onUpdate);
    };
  }, [loadCounts, pathname, currentTab]);

  const isItemActive = (href: string) => {
    const [cleanHref, queryPart] = href.split("?");
    if (queryPart) {
      const targetTab = new URLSearchParams(queryPart).get("tab");
      return pathname === cleanHref && currentTab === targetTab;
    }
    if (cleanHref === "/admin") return pathname === "/admin";
    return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
  };

  return (
    <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
      {ADMIN_NAV_SECTIONS.map((section, idx) => {
        const visibleItems = section.items.filter((item) =>
          hasAnyPermission(user, item.requiredPermissions)
        );
        if (visibleItems.length === 0) return null;
        return (
          <div key={section.title ?? `section-${idx}`}>
            {section.title && (
              <p className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-500">
                {section.title}
              </p>
            )}
            <ul className="space-y-0.5">
              {visibleItems.map((item) => {
              const Icon = item.icon;
              const active = isItemActive(item.href);
              const badgeCount = counts[item.href] ?? 0;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onCloseMobile}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-all ${
                      active
                        ? "bg-[#FAF2E1] text-[#7A5312] border border-[#C99A3D]/45 font-semibold"
                        : "text-gray-700 font-medium border border-transparent hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#855D19]" : "text-gray-500"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {badgeCount > 0 && (
                      <span
                        className={`ml-2 flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold leading-none ${
                          active
                            ? "bg-[#9C7024] text-white"
                            : "bg-[#D4AF37] text-gray-950"
                        }`}
                      >
                        {badgeCount}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          </div>
        );
      })}
    </nav>
  );
}

export default function AdminSidebar({
  mobileOpen,
  onCloseMobile,
}: AdminSidebarProps) {
  const sidebarContent = (
    <div className="flex h-full flex-col bg-white border-r border-[#E6DFD3] text-[#1A1D24]">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#EFEAE0]">
        <Link
          href="/admin"
          onClick={onCloseMobile}
          className="flex items-center gap-3 group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FAF2E1] border border-[#C99A3D]/50 text-[#855D19] text-base font-bold">
            P
          </div>
          <div className="leading-tight">
            <p className="text-[15px] font-bold tracking-tight text-gray-900 group-hover:text-[#855D19] transition-colors">
              Platinum Hospitality
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#855D19]">
              Corporate CMS
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Sections */}
      <Suspense fallback={<div className="flex-1 px-3 py-4" />}>
        <SidebarNav onCloseMobile={onCloseMobile} />
      </Suspense>

      {/* Footer Version */}
      <div className="border-t border-[#EFEAE0] px-5 py-3 text-xs text-gray-500 flex items-center justify-between">
        <span>UAE Operations</span>
        <span className="font-semibold text-[#855D19]">v2.0 UI</span>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block lg:w-72 lg:shrink-0">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full shadow-xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
