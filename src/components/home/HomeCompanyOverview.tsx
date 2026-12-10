"use client";

import {
  ArrowUpRight,
  Award,
  ChefHat,
  Quote,
  TrendingUp,
  Users,
  Utensils,
} from "lucide-react";
import type { ModalMode } from "@/components/Navbar";
import { SlideIn } from "@/components/home/MotionPrimitives";

interface HomeCompanyOverviewProps {
  onOpenModal: (mode: ModalMode) => void;
}

export default function HomeCompanyOverview({
  onOpenModal,
}: HomeCompanyOverviewProps) {

  return (
    <section
      id="company-overview"
      className="relative w-full bg-[#FAF6EE] py-16 sm:py-24 border-t border-[#C9A45C]/25 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          {/* Left: Interactive Luxury Video Frame */}
          <SlideIn direction="left" className="lg:col-span-6 relative">
            <div className="relative rounded-2xl border-2 border-[#D4AF63]/45 bg-white p-2 shadow-[0_24px_65px_rgba(140,98,24,0.14)]">
              <div className="relative aspect-[16/10.5] w-full rounded-xl overflow-hidden bg-[#0B0D12]">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  poster="/images/company-overview-art.jpg"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                >
                  <source src="/videos/company-overview.mp4" type="video/mp4" />
                </video>

                {/* Top-Left Live Pill */}
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 px-3 py-1 text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#FAF6EE]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8C374]" />
                  <span>Live Playback &bull; Artisanal Gastronomy</span>
                </div>

                {/* Top-Right Heritage Seal */}
                <div className="hidden sm:flex absolute top-3 right-3 w-16 h-16 rounded-full border border-dashed border-[#E8C374]/85 bg-black/50 backdrop-blur-sm flex-col items-center justify-center text-center text-[#FAF6EE]">
                  <span className="font-serif text-sm font-bold text-[#F5DA93] leading-none">
                    20+
                  </span>
                  <span className="text-[7px] tracking-widest uppercase mt-0.5">
                    Years
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Left-Top Experience Card */}
            <div className="hidden xl:flex absolute -left-5 top-14 rounded-xl border border-[#C9A45C]/45 bg-white/90 backdrop-blur-md px-3.5 py-2.5 shadow-lg items-center gap-2.5">
              <div>
                <p className="text-[11px] font-bold text-[#1A1D24]">
                  20+ <span className="font-semibold">YEARS EXPERIENCE</span>
                </p>
                <p className="text-[10px] text-[#5C6270]">
                  Leading F&amp;B Concepts across the UAE
                </p>
              </div>
              <TrendingUp className="w-4 h-4 text-[#B38728] shrink-0" />
            </div>

            {/* Floating Chapter Pills */}
            <div className="hidden xl:flex flex-col gap-1.5 absolute -left-4 bottom-16">
              {["01 / The Craft", "02 / Operations", "03 / Expansion"].map(
                (label) => (
                  <span
                    key={label}
                    className="px-3 py-1 rounded-lg bg-white/85 backdrop-blur-md border border-[#C9A45C]/35 text-[10px] font-medium text-[#1A1D24] shadow-sm"
                  >
                    {label}
                  </span>
                )
              )}
            </div>
          </SlideIn>

          {/* Right: Editorial Content */}
          <SlideIn direction="right" delay={0.1} className="lg:col-span-6">
            <span className="inline-block px-4 py-1 rounded-full border border-[#C9A45C]/45 bg-[#EFE6D5] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-4">
              Company Overview
            </span>

            <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#1A1D24] mb-4">
              Platinum <span className="text-gold-dark">Hospitality</span>
              <span className="block text-gold-dark">Management</span>
            </h2>

            <p className="text-sm text-[#4A4F5A] leading-relaxed mb-6">
              Platinum Hospitality Management is a UAE-based food and beverage
              management company dedicated to creating, operating, and{" "}
              <span className="font-semibold text-[#8A631D]">
                elevating exceptional dining concepts.
              </span>{" "}
              As a trusted partner in the hospitality industry, we specialize in
              delivering refined culinary experiences supported by strong
              operational expertise and sustainable growth strategies.
            </p>

            {/* Quote Card */}
            <div className="rounded-2xl border border-[#C9A45C]/35 bg-white p-5 sm:p-6 mb-5 shadow-sm">
              <div className="flex items-start gap-3.5 mb-4">
                <span className="w-8 h-8 rounded-full bg-[#EFE6D5] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0 mt-0.5">
                  <Quote className="w-3.5 h-3.5" />
                </span>
                <p className="text-xs sm:text-[13px] italic text-[#343942] leading-relaxed">
                  &ldquo;Great hospitality is built on consistency, strong
                  systems, and a clear long-term vision. Our focus is on
                  creating brands that perform sustainably while delivering
                  memorable guest experiences.&rdquo;
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EFE6D5] text-[10.5px]">
                <span className="font-semibold tracking-[0.12em] uppercase text-[#8A631D]">
                  CEO &amp; Founder &bull; Platinum Hospitality
                </span>
                <span className="text-[#6B717E]">Executive Leadership</span>
              </div>
            </div>

            {/* Business & Partnership Inquiries Card */}
            <div className="rounded-2xl border border-[#C9A45C]/35 bg-white p-5 sm:p-6 shadow-sm mb-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-8 h-8 rounded-lg bg-[#F5EFE2] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                  <ChefHat className="w-4 h-4" strokeWidth={1.6} />
                </span>
                <h3 className="font-serif font-semibold text-base text-[#1A1D24]">
                  Business &amp; Partnership Inquiries
                </h3>
              </div>

              <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed mb-4">
                Reach out to Platinum Hospitality Management for brand
                partnerships, restaurant management solutions, and hospitality
                collaborations.
              </p>

              <button
                type="button"
                onClick={() => onOpenModal("enquire")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-[#0d121c] text-[11px] font-bold tracking-[0.12em] uppercase shadow-[0_4px_16px_rgba(204,154,60,0.28)] hover:brightness-105 transition-all cursor-pointer"
              >
                <span>Connect With Us Anytime</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#0d121c]" />
              </button>
            </div>

            {/* Bottom Micro-Stats Row */}
            <div className="flex flex-wrap items-center gap-5 text-[11px] font-medium text-[#4A4F5A]">
              <span className="inline-flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5 text-[#9A6F21]" />
                15+ Dining Concepts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#9A6F21]" />
                500+ Culinary Artisans
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#9A6F21]" />
                Top UAE F&amp;B Partners
              </span>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
