"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Landmark } from "lucide-react";
import { OFFICIAL_BENEFITS, type CateringEventType } from "@/data/cateringServices";

export default function OfficialCateringCard({
  onSelect,
}: {
  onSelect: (type: CateringEventType) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="relative rounded-2xl border border-[#C9A45C]/45 bg-white/95 backdrop-blur-sm p-6 sm:p-7 shadow-[0_20px_50px_rgba(140,98,24,0.08)] hover:border-[#B38728]/75 hover:shadow-[0_26px_60px_rgba(140,98,24,0.14)] transition-[border-color,box-shadow] duration-300 flex flex-col justify-between overflow-hidden"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF63]/75 to-transparent"
      />
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-11 h-11 rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
            <Landmark className="w-5 h-5" strokeWidth={1.6} />
          </span>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D]">
              03 &bull; Official &amp; Public Events
            </p>
            <h3 className="font-serif text-xl sm:text-[22px] text-[#1A1D24] leading-snug">
              Professional Hospitality for Significant Occasions.
            </h3>
          </div>
        </div>

        <p className="text-sm sm:text-[15px] text-[#2C313A] leading-relaxed mb-5">
          Structured coordination, attentive service, and dependable execution
          for government entities, public institutions, and formal community
          receptions.
        </p>

        <ul className="space-y-3">
          {OFFICIAL_BENEFITS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[13.5px] font-medium text-[#1F242D]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#9A6F21] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-5 mt-6 border-t border-[#EFE6D5]">
        <button
          type="button"
          onClick={() => onSelect("Official / Public Event")}
          className="group inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#9A6F21] hover:text-[#1A1D24] transition-colors cursor-pointer"
        >
          <span>Discuss Your Event</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}
