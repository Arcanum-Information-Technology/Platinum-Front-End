"use client";

import Link from "next/link";
import {
  ExternalLink,
  Image as ImageIcon,
  Menu,
  Search,
  ChevronDown,
} from "lucide-react";

interface AdminTopbarProps {
  onOpenMobileMenu: () => void;
}

export default function AdminTopbar({ onOpenMobileMenu }: AdminTopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E6DFD3] bg-white/90 px-4 sm:px-6 lg:px-8 backdrop-blur-md">
      {/* Left: Mobile Trigger + Live Status */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden rounded-lg border border-stone-200 bg-stone-50 p-2 text-stone-700 hover:bg-stone-100"
          aria-label="Open navigation"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="hidden sm:flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
          <span className="text-gray-600 font-medium">Restaurant Status:</span>
          <span className="font-semibold text-emerald-800">
            Live &amp; Accepting Bookings
          </span>
        </div>
      </div>

      {/* Center/Right: Quick Search + Actions */}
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

        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-stone-200 bg-[#FAF8F4] py-1 pl-1.5 pr-2.5 hover:border-[#C99A3D]/50 transition-colors"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C99A3D] text-[11px] font-bold text-white">
            A
          </span>
          <span className="hidden sm:inline text-xs font-medium text-[#1A1D24]">
            Administrator
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
        </button>
      </div>
    </header>
  );
}
