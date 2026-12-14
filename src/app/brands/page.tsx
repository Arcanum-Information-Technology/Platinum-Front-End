"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar, { type ModalMode } from "@/components/Navbar";
import ActionModal from "@/components/ActionModal";
import BrandsPortfolioSection from "@/components/brands/BrandsPortfolioSection";
import AboutFooter from "@/components/about-us/AboutFooter";

export default function BrandsPage() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-hidden">
        {/* Top Hero Banner */}
        <section className="relative w-full bg-[#0C111B] text-white pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,99,0.14),_transparent_65%)]"
          />
          <Navbar onOpenModal={setModalMode} />

          <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#d4af63]/75" />
              <span className="text-[10.5px] font-medium tracking-[0.24em] uppercase text-[#e6cf9f]">
                Culinary Portfolio
              </span>
              <span className="w-8 h-px bg-[#d4af63]/75" />
            </div>

            <h1 className="font-serif font-normal text-4xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.1] mb-4">
              <span className="text-[#f6f1e7]">Our </span>
              <span className="text-gold-gradient">Brands</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-2xl mx-auto">
              Distinctive hospitality concepts united by operational expertise,
              culinary authenticity, and sustainable long-term growth across the
              UAE.
            </p>
          </div>
        </section>

        <BrandsPortfolioSection />

        <AboutFooter onOpenModal={setModalMode} />
        <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </div>
    </MotionConfig>
  );
}
