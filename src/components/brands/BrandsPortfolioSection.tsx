"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import type { ModalMode } from "@/components/Navbar";
import { FadeIn } from "@/components/home/MotionPrimitives";
import { BRANDS_DATA, type BrandFilterGroup } from "@/data/brands";

const FILTER_TABS: ("All Brands" | BrandFilterGroup)[] = [
  "All Brands",
  "Cafés",
  "Fine Dining",
  "Casual Dining",
  "International Cuisine",
];

interface BrandsPortfolioSectionProps {
  onOpenModal: (mode: ModalMode) => void;
}

export default function BrandsPortfolioSection({
  onOpenModal,
}: BrandsPortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<
    "All Brands" | BrandFilterGroup
  >("All Brands");

  const filteredBrands =
    activeFilter === "All Brands"
      ? BRANDS_DATA
      : BRANDS_DATA.filter((brand) =>
        brand.filterGroups.includes(activeFilter)
      );

  return (
    <>
      {/* Distinctive Experiences Ivory Portfolio Section */}
      <section className="w-full bg-[#FAF6EE] py-14 sm:py-20 border-t border-[#C9A45C]/25">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          {/* Section Header with Side Lines */}
          <FadeIn className="text-center max-w-4xl mx-auto mb-8">
            <div className="flex items-center justify-center gap-5 mb-3">
              <span className="hidden sm:block h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A45C]/55" />
              <h2 className="font-serif font-normal text-2xl sm:text-3xl lg:text-[34px] tracking-tight text-[#1A1D24] shrink-0">
                A Collection of Distinctive Experiences
              </h2>
              <span className="hidden sm:block h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A45C]/55" />
            </div>
            <p className="text-xs sm:text-sm text-[#4A4F5A] leading-relaxed">
              From timeless cafés to contemporary dining destinations, explore
              our diverse hospitality concepts.
            </p>
          </FadeIn>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10 sm:mb-12">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${isActive
                    ? "bg-[#12151C] text-white shadow-sm"
                    : "bg-white text-[#4A4F5A] border border-[#C9A45C]/35 hover:border-[#9A6F21] hover:text-[#1A1D24]"
                    }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* All Brands Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredBrands.map((brand, idx) => {
                const brandNumber = String(
                  BRANDS_DATA.findIndex((b) => b.slug === brand.slug) + 1
                ).padStart(2, "0");

                return (
                  <motion.div
                    key={brand.slug}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    whileHover={{ y: -4 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group rounded-2xl border border-[#C9A45C]/30 bg-white overflow-hidden shadow-sm hover:border-[#B38728]/75 hover:shadow-md transition-colors flex flex-col"
                  >
                  {/* Top Photo with Editorial Number + Overlaid Category & Title */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0D12]">
                    <Image
                      src={brand.photo}
                      alt={brand.name}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15"
                    />

                    {/* Top-Left Number + Gold Line */}
                    <div className="absolute top-3.5 left-4 flex items-center gap-2.5">
                      <span className="font-serif text-lg text-[#F5E6C4] leading-none">
                        {brandNumber}
                      </span>
                      <span className="w-7 h-px bg-[#D4AF63]/80" />
                    </div>

                    <div className="absolute inset-x-4 bottom-3.5">
                      <p className="text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#F3D892] mb-0.5 line-clamp-1">
                        {brand.category}
                      </p>
                      <h3 className="font-serif text-xl sm:text-[22px] text-white leading-tight">
                        {brand.name}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
                    <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed mb-5">
                      {brand.shortDescription}
                    </p>

                    <div className="pt-3.5 border-t border-[#F0E8D8] flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6B717E] truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#9A6F21] shrink-0" />
                        <span className="truncate">{brand.location}</span>
                      </span>

                      <Link
                        href={`/brands/${brand.slug}`}
                        className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#8A631D] hover:text-[#6E4D12] transition-colors shrink-0"
                      >
                        <span>Explore Brand</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Bottom Dark CTA Banner — Grow With Us */}
      <section className="relative w-full overflow-hidden bg-[#0C111B] text-white py-14 sm:py-16 border-t border-[#C9A45C]/30">
        <Image
          src="/images/brands-hero-bg.jpg"
          alt=""
          fill
          unoptimized
          aria-hidden="true"
          className="pointer-events-none object-cover object-center opacity-65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0E14]/92 via-[#0B0E14]/70 to-[#0B0E14]/40"
        />

        <FadeIn className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-7 h-px bg-[#d4af63]/80" />
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#e6cf9f]">
                Grow With Us
              </span>
            </div>
            <h2 className="font-serif font-normal text-2xl sm:text-3xl lg:text-[36px] text-[#FAF6EE] leading-tight mb-2">
              Have a Vision for Hospitality?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300/90 max-w-xl">
              Explore partnership and franchise opportunities with Platinum
              Hospitality.
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onOpenModal("enquire")}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_26px_rgba(228,186,100,0.32)] hover:brightness-105 transition-all cursor-pointer self-start md:self-auto shrink-0"
          >
            <span>Let&apos;s Connect</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
          </motion.button>
        </FadeIn>
      </section>
    </>
  );
}
