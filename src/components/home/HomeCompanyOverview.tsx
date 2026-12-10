"use client";

import Image from "next/image";
import { ArrowRight, Handshake } from "lucide-react";
import type { ModalMode } from "@/components/Navbar";

interface HomeCompanyOverviewProps {
  onOpenModal: (mode: ModalMode) => void;
}

export default function HomeCompanyOverview({
  onOpenModal,
}: HomeCompanyOverviewProps) {
  return (
    <section
      id="company-overview"
      className="relative w-full bg-[#FAF6EE] py-16 sm:py-24 border-t border-[#C9A45C]/25"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left: Framed Culinary Image + Overlapping Experience Badge */}
          <div className="lg:col-span-5 relative pb-6 sm:pb-8">
            <div className="relative rounded-2xl border border-[#C9A45C]/35 bg-white p-2.5 shadow-[0_20px_50px_rgba(26,29,36,0.08)]">
              <div className="relative aspect-[4/3.4] w-full rounded-xl overflow-hidden">
                <Image
                  src="/images/company-overview-art.jpg"
                  alt="Artisanal Gastronomy and Culinary Precision"
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D1119]/90 via-[#0D1119]/55 to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#121620]/85 backdrop-blur-md border border-white/15 px-4 py-3">
                  <p className="font-serif text-sm text-[#FAF6EE]">
                    Artisanal Gastronomy &amp; Culinary Precision
                  </p>
                  <p className="text-[11px] text-slate-300/85 mt-0.5">
                    Sourced from premier growers, crafted by master artisans
                  </p>
                </div>
              </div>
            </div>

            {/* Overlapping 20+ Years Experience Badge */}
            <div className="relative sm:absolute sm:bottom-0 sm:right-4 mt-4 sm:mt-0 rounded-xl border border-[#C9A45C]/45 bg-white/95 backdrop-blur-md px-4 py-3 shadow-[0_14px_35px_rgba(26,29,36,0.12)] flex items-center gap-3.5 max-w-xs">
              <div className="w-11 h-11 rounded-lg bg-[#D4AF63] text-[#141821] font-serif font-bold text-base flex items-center justify-center shrink-0">
                20+
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#1A1D24]">
                  Years Experience
                </p>
                <p className="text-[11px] text-[#5C6270] mt-0.5">
                  Leading F&amp;B concepts across the UAE
                </p>
              </div>
            </div>
          </div>

          {/* Right: Company Overview Content */}
          <div className="lg:col-span-7">
            <span className="inline-block px-3.5 py-1 rounded-full border border-[#C9A45C]/45 bg-[#EFE6D5] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-5">
              Company Overview
            </span>

            <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] tracking-tight text-[#1A1D24] mb-5">
              Platinum Hospitality
              <span className="block text-gold-dark">Management</span>
            </h2>

            <p className="text-sm text-[#4A4F5A] leading-relaxed mb-6">
              Platinum Hospitality Management is a UAE-based food and beverage
              management company dedicated to creating, operating, and elevating
              exceptional dining concepts. As a trusted partner in the
              hospitality industry, we specialize in delivering refined culinary
              experiences supported by strong operational expertise and
              sustainable growth strategies.
            </p>

            {/* Executive Quote Box */}
            <div className="rounded-xl border border-[#C9A45C]/30 bg-white p-5 sm:p-6 mb-5 shadow-sm">
              <p className="text-xs sm:text-[13px] italic text-[#343942] leading-relaxed mb-4">
                &ldquo;Great hospitality is built on consistency, strong
                systems, and a clear long-term vision. Our focus is on creating
                brands that perform sustainably while delivering memorable guest
                experiences.&rdquo;
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E6DEC8]">
                <span className="text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#8A631D]">
                  CEO &amp; Founder Platinum Hospitality
                </span>
                <span className="text-[11px] text-[#6B717E]">
                  Executive Leadership
                </span>
              </div>
            </div>

            {/* Business & Partnership Inquiries Card */}
            <div className="rounded-xl border border-[#C9A45C]/30 bg-white p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#F5EFE2] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                  <Handshake className="w-4 h-4" strokeWidth={1.6} />
                </span>
                <h3 className="font-serif font-semibold text-base text-[#1A1D24]">
                  Business &amp; Partnership Inquiries
                </h3>
              </div>

              <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed mb-5">
                Reach out to Platinum Hospitality Management for brand
                partnerships, restaurant management solutions, and hospitality
                collaborations.
              </p>

              <button
                type="button"
                onClick={() => onOpenModal("enquire")}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-gold-gradient text-[#0d121c] text-[11px] font-bold tracking-[0.12em] uppercase shadow-[0_4px_16px_rgba(204,154,60,0.28)] hover:brightness-105 transition-all cursor-pointer"
              >
                <span>Connect With Us Anytime</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
