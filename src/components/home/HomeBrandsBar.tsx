"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { PORTFOLIO_BRANDS } from "@/components/Navbar";

const BRAND_EXTERNAL_LINKS: Record<string, string> = {
  Shakespeare: "https://shakespeare.ae/",
  "Otantik Café & Restaurant": "https://otantik.ae/",
  "Chinese Connection": "https://chineseconnection.ae/",
  "Gibran & Co": "https://gibranandco.ae/",
  "Istanbul Tantouni":
    "https://www.instagram.com/istanbul_tantouni?hvrq=Mmg4aTFhY29qM3Fr&utm_source=qr",
  "Shawarma King":
    "https://www.instagram.com/shawarma_king_uae?lqvp=MWYwNXNuM2gxOWgyMg%3D%3D&utm_source=qr",
  BOGO: "https://www.instagram.com/bogo_uae?knvt=MWc4dzFqbmEwNG45Mw%3D%3D&utm_source=qr",
};

export default function HomeBrandsBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.6, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-6 sm:pb-7"
    >
      {/* OUR BRANDS Header */}
      <div className="flex items-center justify-center gap-4 mb-5">
        <span className="h-px flex-1 max-w-xs sm:max-w-md bg-gradient-to-r from-transparent to-[#d4af63]/45" />
        <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#e6cf9f]">
          Our Brands
        </span>
        <span className="h-px flex-1 max-w-xs sm:max-w-md bg-gradient-to-l from-transparent to-[#d4af63]/45" />
      </div>

      {/* 7 Culinary Brands Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 items-center text-center gap-y-4 pb-5 border-b border-white/10">
        {PORTFOLIO_BRANDS.map((brand, idx) => (
          <div
            key={brand}
            className="relative px-3 flex items-center justify-center min-h-[2.5rem]"
          >
            {idx !== 0 && (
              <span
                aria-hidden="true"
                className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-6 w-px bg-[#d4af63]/35"
              />
            )}
            {BRAND_EXTERNAL_LINKS[brand] ? (
              <a
                href={BRAND_EXTERNAL_LINKS[brand]}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-[13px] sm:text-sm text-slate-200/95 hover:text-[#f5da93] transition-colors leading-snug max-w-[125px]"
              >
                {brand}
              </a>
            ) : (
              <a
                href="#our-brands"
                className="font-serif text-[13px] sm:text-sm text-slate-200/95 hover:text-[#f5da93] transition-colors leading-snug max-w-[125px]"
              >
                {brand}
              </a>
            )}
          </div>
        ))}
      </div>

      {/* Bottom 3-Column Services Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 items-center pt-5">
        <div className="relative flex items-center justify-center gap-3 py-2.5 sm:py-1 px-4">
          <svg
            viewBox="0 0 28 24"
            fill="none"
            className="w-7 h-6 text-[#d4af63] shrink-0"
            aria-hidden="true"
          >
            <path
              d="M14 4.5V3M11.5 3H16.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M4.5 16.5C4.5 11.2533 8.75329 7 14 7C19.2467 7 23.5 11.2533 23.5 16.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M2.5 19H25.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M4 16.5H24"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-serif text-sm text-slate-200/95 tracking-wide">
            F&amp;B Management
          </span>
        </div>

        <div className="relative flex items-center justify-center gap-3 py-2.5 sm:py-1 px-4">
          <span
            aria-hidden="true"
            className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 h-7 w-px bg-white/15"
          />
          <Calendar
            className="w-6 h-6 text-[#d4af63] shrink-0"
            strokeWidth={1.35}
          />
          <span className="font-serif text-sm text-slate-200/95 tracking-wide">
            Catering &amp; Events
          </span>
        </div>

        <div className="relative flex items-center justify-center gap-3 py-2.5 sm:py-1 px-4">
          <span
            aria-hidden="true"
            className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 h-7 w-px bg-white/15"
          />
          <svg
            viewBox="0 0 28 24"
            fill="none"
            className="w-7 h-6 text-[#d4af63] shrink-0"
            aria-hidden="true"
          >
            <rect
              x="4"
              y="15"
              width="3.5"
              height="5.5"
              rx="0.6"
              stroke="currentColor"
              strokeWidth="1.35"
            />
            <rect
              x="10"
              y="12"
              width="3.5"
              height="8.5"
              rx="0.6"
              stroke="currentColor"
              strokeWidth="1.35"
            />
            <rect
              x="16"
              y="9"
              width="3.5"
              height="11.5"
              rx="0.6"
              stroke="currentColor"
              strokeWidth="1.35"
            />
            <path
              d="M4.5 11.5L11.5 7.5L16.5 8.5L23.5 3.5M23.5 3.5H19.5M23.5 3.5V7.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-serif text-sm text-slate-200/95 tracking-wide">
            Brand Development
          </span>
        </div>
      </div>
    </motion.div>
  );
}
