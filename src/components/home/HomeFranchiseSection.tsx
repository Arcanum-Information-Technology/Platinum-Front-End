"use client";

import Link from "next/link";
import { ArrowRight, Building2, Compass, TrendingUp } from "lucide-react";
import type { ModalMode } from "@/components/Navbar";

interface HomeFranchiseSectionProps {
  onOpenModal: (mode: ModalMode) => void;
}

const FRANCHISE_PILLARS = [
  {
    icon: Compass,
    title: "Turnkey Operations",
    description:
      "End-to-end kitchen engineering, supply chain optimization, and hospitality team training built for consistency.",
  },
  {
    icon: Building2,
    title: "Franchise Expansion",
    description:
      "Proven brand playbooks, site feasibility, and launch support for partners scaling across the UAE and GCC.",
  },
  {
    icon: TrendingUp,
    title: "Brand Development",
    description:
      "Menu innovation, guest experience design, and financial controls that maximize long-term profitability.",
  },
];

export default function HomeFranchiseSection({
  onOpenModal,
}: HomeFranchiseSectionProps) {
  return (
    <section
      id="franchise"
      className="relative w-full bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3.5 mb-3">
            <span className="w-8 h-px bg-[#B38728]" />
            <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8A631D]">
              Management &amp; Franchise
            </span>
            <span className="w-8 h-px bg-[#B38728]" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight mb-4">
            <span className="text-[#1A1D24]">Strategic Growth </span>
            <span className="text-gold-dark">&amp; Franchise Model</span>
          </h2>

          <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed">
            Partner with a proven UAE F&amp;B operator to launch, manage, and
            scale distinctive dining concepts with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {FRANCHISE_PILLARS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-xl border border-[#C9A45C]/35 bg-white p-7 shadow-sm hover:border-[#B38728]/70 transition-colors"
            >
              <Icon className="w-8 h-8 text-[#9A6F21] mb-4" strokeWidth={1.3} />
              <h3 className="font-serif text-xl text-[#1A1D24] mb-2.5">
                {title}
              </h3>
              <p className="text-xs sm:text-[13.5px] text-[#4A4F5A] leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onOpenModal("enquire")}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_24px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all cursor-pointer"
          >
            <span>Franchise &amp; Management Enquiry</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
          </button>

          <Link
            href="/about-us"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#B38728]/55 bg-white text-xs font-semibold text-[#8A631D] hover:border-[#8A631D] hover:bg-[#FAF6EE] transition-all"
          >
            <span>Learn More About Us</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#9A6F21]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
