"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ExternalLink,
  Image as ImageIcon,
  LogOut,
  Menu,
  Search,
} from "lucide-react";
import {
  fetchCorporateProfile,
  logoutAdminApi,
  type AdminUser,
} from "@/lib/api";

interface AdminTopbarProps {
  user: AdminUser;
  onOpenMobileMenu: () => void;
}

export default function AdminTopbar({
  user,
  onOpenMobileMenu,
}: AdminTopbarProps) {
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [isLiveBookings, setIsLiveBookings] = useState(true);

  useEffect(() => {
    const loadStatus = () => {
      fetchCorporateProfile().then((p) => {
        if (p) setIsLiveBookings(p.isLiveAcceptingBookings);
      });
    };
    loadStatus();
    window.addEventListener("corporate-settings-updated", loadStatus);
    return () =>
      window.removeEventListener("corporate-settings-updated", loadStatus);
  }, []);

  const handleLogout = async () => {
    setSigningOut(true);
    await logoutAdminApi();
    router.replace("/admin/login");
  };

  const initial = (user.name || user.email || "A").charAt(0).toUpperCase();

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E6DFD3] bg-white/90 px-4 sm:px-6 lg:px-8 backdrop-blur-md">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden rounded-lg border border-stone-200 bg-stone-50 p-2 text-stone-700 hover:bg-stone-100"
          aria-label="Open navigation"
        >
          <Menu className="h-4 w-4" />
        </button>

          <div
            className={`hidden sm:flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${
              isLiveBookings
                ? "border-emerald-200 bg-emerald-50"
                : "border-amber-200 bg-amber-50"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isLiveBookings
                  ? "bg-emerald-600 animate-pulse"
                  : "bg-amber-500"
              }`}
            />
            <span className="text-gray-600 font-medium">Restaurant Status:</span>
            <span
              className={`font-semibold ${
                isLiveBookings ? "text-emerald-800" : "text-amber-800"
              }`}
            >
              {isLiveBookings ? "Live & Accepting Bookings" : "Bookings Paused"}
            </span>
          </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="hidden md:flex items-center gap-2 rounded-lg border border-gray-300 bg-gray-50 px-3 py-1.5 text-sm text-gray-700 w-56 focus-within:border-[#C99A3D] focus-within:bg-white transition-colors">
          <Search className="h-4 w-4 shrink-0 text-gray-500" />
          <input
            type="text"
            placeholder="Quick search..."
            className="w-full bg-transparent outline-none placeholder:text-gray-500 text-gray-900 text-sm"
          />
          <kbd className="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-[11px] font-medium text-gray-600">
            ⌘K
          </kbd>
        </div>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-[#C99A3D]/60 hover:text-[#9C7024] transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">View Website</span>
        </Link>

        <Link
          href="/admin/media"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-600 hover:bg-stone-100 hover:text-[#1A1D24] transition-colors"
        >
          <ImageIcon className="h-3.5 w-3.5 text-[#9C7024]" />
          <span>Media Library</span>
        </Link>

        <div className="h-5 w-px bg-stone-200 hidden sm:block" />

        <div className="flex items-center gap-2 rounded-full border border-stone-200 bg-[#FAF8F4] py-1 pl-1.5 pr-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C99A3D] text-[11px] font-bold text-white">
            {initial}
          </span>
          <span className="hidden sm:inline text-xs font-medium text-[#1A1D24]">
            {user.name}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          title="Sign out"
          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
      </header>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                <LogOut className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-gray-900">
                  Sign Out
                </h2>
                <p className="text-xs text-gray-600">
                  Would you like to log out of the admin panel?
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={signingOut}
                onClick={() => setConfirmOpen(false)}
                className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={signingOut}
                onClick={handleLogout}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60 cursor-pointer"
              >
                {signingOut ? "Signing out..." : "Yes, Log Out"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
