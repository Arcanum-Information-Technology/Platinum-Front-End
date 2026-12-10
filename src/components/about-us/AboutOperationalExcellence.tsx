"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ModalMode } from "@/components/Navbar";
import { SlideIn } from "@/components/home/MotionPrimitives";

interface AboutOperationalExcellenceProps {
  onOpenModal: (mode: ModalMode) => void;
}

const STANDARDS_INDEX = [
  { label: "Quality Food", value: 89 },
  { label: "Professional Chef", value: 93 },
  { label: "Trusted Consumer", value: 98 },
];

export default function AboutOperationalExcellence({
  onOpenModal,
}: AboutOperationalExcellenceProps) {
  return (
    <section className="relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left: Narrative + Partner With Us CTA */}
          <SlideIn direction="left" className="lg:col-span-7">
            <div className="flex items-center gap-3.5 mb-3">
              <span className="w-8 h-px bg-[#B38728]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
                Decades of Hospitality Management Excellence
              </span>
            </div>

            <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight mb-5">
              <span className="block text-[#1A1D24]">Strategic Expertise.</span>
              <span className="block text-gold-dark">
                Operational Precision.
              </span>
            </h2>

            <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed mb-8">
              With decades of combined industry experience, Platinum Hospitality
              Management specializes in building, managing, and scaling
              high-performing food and beverage brands. From concept development
              to daily operations, our team ensures consistency, efficiency, and
              long-term profitability across every hospitality venture we lead.
            </p>

            <button
              type="button"
              onClick={() => onOpenModal("enquire")}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_22px_rgba(204,154,60,0.28)] hover:brightness-105 transition-all cursor-pointer"
            >
              <span>Partner With Us</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
            </button>
          </SlideIn>

          {/* Right: Operational Standards Index */}
          <SlideIn direction="right" delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl border border-[#C9A45C]/40 bg-white p-6 sm:p-8 shadow-sm">
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8A631D] mb-2">
                Performance Benchmarks
              </p>
              <h3 className="font-serif text-2xl text-[#1A1D24] mb-6">
                Operational Standards Index
              </h3>

              <div className="space-y-6">
                {STANDARDS_INDEX.map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="font-medium text-[#1A1D24]">
                        {metric.label}
                      </span>
                      <span className="font-serif font-semibold text-[#8A631D]">
                        {metric.value}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#EFE6D5] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${metric.value}%` }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gold-gradient"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
