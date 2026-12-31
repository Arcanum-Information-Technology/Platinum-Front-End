"use client";

import { motion } from "framer-motion";
import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import { CORPORATE_FEATURES, CORPORATE_SEGMENTS } from "@/data/cateringServices";

export default function CorporateCateringCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -32, y: 18 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="relative lg:col-span-7 rounded-2xl border border-[#C9A45C]/45 bg-white/95 backdrop-blur-sm p-6 sm:p-8 shadow-[0_20px_50px_rgba(140,98,24,0.08)] hover:border-[#B38728]/75 hover:shadow-[0_26px_60px_rgba(140,98,24,0.14)] transition-[border-color,box-shadow] duration-300 flex flex-col justify-between overflow-hidden"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF63]/75 to-transparent"
      />
      <div>
        <div className="flex items-center gap-3 mb-5">
          <span className="w-11 h-11 rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
            <Building2 className="w-5 h-5" strokeWidth={1.6} />
          </span>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D]">
              01 &bull; Institutional &amp; Business
            </p>
            <h3 className="font-serif text-2xl text-[#1A1D24]">
              Corporate Catering Services
            </h3>
          </div>
        </div>

        <p className="text-sm sm:text-[15.5px] text-[#2C313A] leading-relaxed mb-6">
          Comprehensive event and daily hospitality programs designed for both{" "}
          <strong className="font-semibold text-[#1A1D24]">
            private establishments
          </strong>{" "}
          and{" "}
          <strong className="font-semibold text-[#1A1D24]">
            government institutions
          </strong>
          , backed by Platinum Hospitality&apos;s operational standards.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {CORPORATE_SEGMENTS.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="rounded-xl border border-[#EFE6D5] bg-[#FAF6EE] p-4 sm:p-5 hover:border-[#C9A45C]/60 transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <Icon className="w-4 h-4 text-[#9A6F21] shrink-0" />
                <h4 className="font-serif text-[17px] font-semibold text-[#1A1D24]">
                  {title}
                </h4>
              </div>
              <p className="text-[13px] sm:text-[13.5px] text-[#373D48] leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </div>

        <ul className="space-y-3">
          {CORPORATE_FEATURES.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-[13.5px] sm:text-sm font-medium text-[#1F242D]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#9A6F21] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-6 mt-6 border-t border-[#EFE6D5]">
        <a
          href="#catering-inquiry"
          className="group inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#9A6F21] hover:text-[#1A1D24] transition-colors"
        >
          <span>Request Corporate Proposal</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </motion.div>
  );
}
