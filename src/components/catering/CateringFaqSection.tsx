"use client";

import { useState } from "react";
import ResponsiveSectionBg from "@/components/ResponsiveSectionBg";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";
import {
  DEFAULT_CATERING_FULL_CONTENT,
  type CateringFullContent,
} from "@/lib/cateringContent";

export default function CateringFaqSection({
  content = DEFAULT_CATERING_FULL_CONTENT.faq,
}: {
  content?: CateringFullContent["faq"];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative w-full bg-[#0B0D12] text-[#F6F1E7] py-16 sm:py-22 border-t border-[#D4AF63]/25 overflow-hidden">
      <ResponsiveSectionBg
        src="/images/catering/faq-bg.jpg"
        opacityClassName="opacity-95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0B0D12]/20"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="w-8 h-px bg-[#D4AF63]/75" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#E6CF9F]">
              {content.eyebrow}
            </span>
            <span className="w-8 h-px bg-[#D4AF63]/75" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl tracking-tight text-[#F6F1E7]">
            {content.titleStart}{" "}
            <span className="text-gold-gradient">{content.titleHighlight}</span>
          </h2>
        </FadeIn>

        <div className="space-y-3">
          {content.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-[#D4AF63]/30 bg-[#121620]/85 backdrop-blur-sm overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.28)] hover:border-[#D4AF63]/60 transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left cursor-pointer"
                >
                  <span className="font-serif text-base sm:text-lg font-normal text-[#F6F1E7]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#E6CF9F] shrink-0 transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-4 pt-0 text-[13.5px] sm:text-sm text-[#D6D0C4] leading-relaxed border-t border-[#D4AF63]/15">
                        <p className="pt-3">{item.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
