"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NAV_ITEMS, type ModalMode } from "./navData";

interface MobileNavDrawerProps {
  items?: Array<{ label: string; href: string }>;
  isNavActive: (label: string, href: string) => boolean;
  onClose: () => void;
  onOpenModal?: (mode: ModalMode) => void;
}

export default function MobileNavDrawer({
  items = NAV_ITEMS,
  isNavActive,
  onClose,
  onOpenModal,
}: MobileNavDrawerProps) {
  return (
    <div className="lg:hidden mx-5 mt-2 rounded-2xl bg-[#111318]/95 backdrop-blur-xl border border-[#d4af63]/30 p-4 shadow-2xl space-y-3">
      <div className="flex flex-col gap-1">
        {items.map(({ label, href }) => {
          const isActive = isNavActive(label, href);
          return (
            <Link
              key={label}
              href={href}
              onClick={onClose}
              className={`px-3 py-2 rounded-xl text-sm ${
                isActive
                  ? "bg-[#d4af63]/15 text-[#e6c27a]"
                  : "text-slate-200 hover:bg-white/5"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
      <Link
        href="/contact-us"
        onClick={onClose}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold"
      >
        <span>Enquire Now</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
