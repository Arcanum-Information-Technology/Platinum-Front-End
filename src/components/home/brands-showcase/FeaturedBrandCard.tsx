"use client";

import { useRef, type RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, type MotionValue } from "framer-motion";
import type { BrandShowcaseItem } from "./brandsData";

interface FeaturedBrandCardProps {
  cardRef: RefObject<HTMLDivElement | null>;
  activeBrand: BrandShowcaseItem;
  activeIndex: number;
  total: number;
  direction: number;
  smoothProgress: MotionValue<number>;
  onSelectBrand: (idx: number) => void;
}

export default function FeaturedBrandCard({
  cardRef,
  activeBrand,
  activeIndex,
  total,
  direction,
  smoothProgress,
  onSelectBrand,
}: FeaturedBrandCardProps) {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  return (
    <motion.div
      ref={cardRef}
      onTouchStart={(e) => {
        const t = e.touches[0];
        touchStartRef.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        const start = touchStartRef.current;
        touchStartRef.current = null;
        if (!start) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          const nextIdx =
            dx < 0
              ? (activeIndex + 1) % total
              : (activeIndex - 1 + total) % total;
          onSelectBrand(nextIdx);
        }
      }}
      className="relative -mx-5 sm:mx-0 md:mx-auto md:max-w-[820px] rounded-none sm:rounded-2xl overflow-hidden bg-[#0C0C10] brand-card border-y sm:border border-[#C99A3D]/35 min-h-[255px] sm:min-h-[280px] touch-pan-y flex"
    >
      {/* Smoothed Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="hidden md:block absolute top-0 left-0 right-0 h-[2.5px] bg-gold-gradient origin-left z-30"
      />

      {/* Full-Width Dark Info + Cross-fading Food/Interior Photography */}
      <div className="relative w-full p-6 sm:p-8 flex flex-col justify-between text-[#FFF9F0] overflow-hidden">
        <div>
          <AnimatePresence initial={false}>
            <motion.div
              key={activeBrand.photo}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src={activeBrand.photo}
                alt=""
                fill
                unoptimized
                className="object-cover object-right opacity-95"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0C0C10] via-[#0C0C10]/85 via-45% to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0C0C10]/80 via-transparent to-[#0C0C10]/40"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Top Meta Row */}
        <div className="relative z-10 flex items-center gap-2.5 mb-3">
          <span className="font-mono text-[11px] font-semibold text-[#E8C875] tracking-wider whitespace-nowrap">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <span className="px-2.5 py-0.5 rounded-full border border-[#C99A3D]/45 bg-[#0C0C10]/75 text-[9px] font-semibold tracking-[0.18em] uppercase text-[#F5DFA0] whitespace-nowrap">
            Featured Brand
          </span>
        </div>

        {/* Brand Copy */}
        <div className="relative z-10 my-auto py-1 min-h-[115px] flex items-center">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={activeBrand.name}
              initial={{ opacity: 0, y: direction * 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: direction * -12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white leading-tight">
                {activeBrand.name}
              </h3>
              <p className="font-serif text-base sm:text-lg text-[#E8C875] mt-0.5 mb-2">
                {activeBrand.category}
              </p>
              <p className="text-xs sm:text-[13px] text-[#F8F0E3]/85 leading-relaxed max-w-md">
                {activeBrand.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Explore CTA */}
        <div className="relative z-10 pt-3">
          {activeBrand.href ? (
            <a
              href={activeBrand.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 group text-xs font-semibold text-[#FFF9F0] hover:text-[#F5DFA0] transition-colors"
            >
              <span className="w-7 h-7 rounded-full bg-gold-gradient text-[#0C0C10] flex items-center justify-center shadow-[0_0_16px_rgba(201,154,61,0.45)] group-hover:scale-105 transition-transform">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span>Explore Brand</span>
            </a>
          ) : (
            <Link
              href="/brands"
              className="inline-flex items-center gap-2.5 group text-xs font-semibold text-[#FFF9F0] hover:text-[#F5DFA0] transition-colors"
            >
              <span className="w-7 h-7 rounded-full bg-gold-gradient text-[#0C0C10] flex items-center justify-center shadow-[0_0_16px_rgba(201,154,61,0.45)] group-hover:scale-105 transition-transform">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span>Explore Brand</span>
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}
