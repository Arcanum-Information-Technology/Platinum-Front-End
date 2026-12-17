"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";
import {
  BRANDS_DATA,
  type BrandFilterGroup,
  type BrandItem,
} from "@/data/brands";
import { fetchBrands } from "@/lib/api";
import {
  DEFAULT_BRANDS_PAGE_CONTENT,
  type BrandsPageContent,
} from "@/lib/subpageContent";

const FILTER_TABS: ("All Brands" | BrandFilterGroup)[] = [
  "All Brands",
  "Cafés",
  "Fine Dining",
  "Casual Dining",
  "International Cuisine",
];

export default function BrandsPortfolioSection({
  content = DEFAULT_BRANDS_PAGE_CONTENT.portfolio,
}: {
  content?: BrandsPageContent["portfolio"];
}) {
  const [brands, setBrands] = useState<BrandItem[]>(BRANDS_DATA);
  const [activeFilter, setActiveFilter] = useState<
    "All Brands" | BrandFilterGroup
  >("All Brands");

  useEffect(() => {
    fetchBrands().then(setBrands);
  }, []);

  const filteredBrands =
    activeFilter === "All Brands"
      ? brands
      : brands.filter((brand) =>
          brand.filterGroups.includes(activeFilter)
        );

  return (
    <>
      {/* Distinctive Experiences Ivory Portfolio Section */}
      <section className="relative w-full overflow-hidden bg-[#FAF6EE] py-14 sm:py-20 border-t border-[#C9A45C]/25">
        <Image
          src="/images/brands-section-bg.jpg"
          alt=""
          fill
          unoptimized
          aria-hidden="true"
          className="pointer-events-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#FAF6EE]/30"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          {/* Section Header */}
          <FadeIn className="text-center max-w-4xl mx-auto mb-8">
            <div className="flex items-center justify-center gap-4 mb-2.5">
              <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#C9A45C]/60" />
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#9A6F21]">
                {content.eyebrow}
              </span>
              <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#C9A45C]/60" />
            </div>
            <h2 className="font-serif font-normal text-2xl sm:text-3xl lg:text-[36px] tracking-tight text-[#1A1D24] mb-2">
              {content.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#4A4F5A] leading-relaxed">
              {content.subtitle}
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
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#12151C] text-white shadow-sm"
                      : "bg-white text-[#4A4F5A] border border-[#C9A45C]/35 hover:border-[#9A6F21] hover:text-[#1A1D24]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* All Brands Full-Bleed Overlay Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8"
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
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    whileHover={{ y: -4 }}
                    transition={{
                      duration: 1.45,
                      delay: idx * 0.16,
                      ease: [0.22, 1, 0.36, 1],
                      layout: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                    }}
                    className="group relative min-h-[255px] sm:min-h-[275px] rounded-2xl border border-[#C9A45C]/35 bg-[#0B0D12] overflow-hidden shadow-[0_18px_45px_rgba(26,29,36,0.14)] hover:border-[#D4AF63]/80 transition-colors flex flex-col justify-between p-6 sm:p-7"
                  >
                    {/* Full-Bleed Background Photo + Atmospheric Gradient */}
                    <Image
                      src={brand.photo}
                      alt={brand.name}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 via-55% to-black/20"
                    />

                    {/* Top-Left Number + Gold Line */}
                    <div className="relative z-10 flex items-center gap-2.5">
                      <span className="font-serif text-lg text-[#F5E6C4] leading-none">
                        {brandNumber}
                      </span>
                      <span className="w-8 h-px bg-[#D4AF63]/80" />
                    </div>

                    {/* Bottom Overlaid Details */}
                    <div className="relative z-10 mt-auto pt-10">
                      <span className="inline-block rounded-full border border-[#D4AF63]/45 bg-black/55 backdrop-blur-sm px-3 py-1 text-[9px] font-semibold tracking-[0.16em] uppercase text-[#F3D892] mb-2">
                        {brand.category}
                      </span>

                      <h3 className="font-serif text-2xl sm:text-[27px] text-white leading-tight mb-1.5">
                        {brand.name}
                      </h3>

                      <p className="text-xs text-white/80 leading-relaxed line-clamp-2 mb-4">
                        {brand.shortDescription}
                      </p>

                      <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-white/75 truncate">
                          <MapPin className="w-3.5 h-3.5 text-[#D4AF63] shrink-0" />
                          <span className="truncate">{brand.location}</span>
                        </span>

                        <Link
                          href={`/brands/${brand.slug}`}
                          className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#F3D892] hover:text-white transition-colors shrink-0"
                        >
                          <span>Explore Brand</span>
                          <span className="w-6 h-6 rounded-full bg-[#D4AF63] text-[#111215] flex items-center justify-center group-hover:scale-105 transition-transform">
                            <ArrowRight className="w-3 h-3" />
                          </span>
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

          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="self-start md:self-auto shrink-0"
          >
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_26px_rgba(228,186,100,0.32)] hover:brightness-105 transition-all"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
            </Link>
          </motion.div>
        </FadeIn>
      </section>
    </>
  );
}
