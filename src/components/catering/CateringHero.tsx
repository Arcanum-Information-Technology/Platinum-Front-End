"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";

interface CateringHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function CateringHero({
  eyebrow,
  title,
  description,
}: CateringHeroProps) {
  return (
    <section className="relative w-full bg-[#0B0D12] text-white overflow-hidden">
      <Image
        src="/images/catering-hero-bg.jpg"
        alt="Luxury catering and banquet hall setup"
        fill
        priority
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-100 brightness-110"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D12]/35 via-[#0B0D12]/15 to-[#0B0D12]/40"
      />
      {/* Subtle sweeping gold hairline */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
      >
        <path
          d="M-10 310 C 260 250, 520 270, 820 340"
          stroke="#D4AF63"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M1450 90 C 1240 160, 1080 240, 920 340"
          stroke="#D4AF63"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      </svg>

      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-16 sm:pt-36 sm:pb-20 text-center"
      >
        <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.22em] uppercase mb-5">
          <Link
            href="/"
            className="text-slate-300 hover:text-[#f5da93] transition-colors"
          >
            Home
          </Link>
          <span aria-hidden="true" className="text-[#d4af63]">
            &bull;
          </span>
          <span className="text-[#e6cf9f]">Catering</span>
        </div>

        <div className="mb-5">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#d4af63]/45 bg-[#14161D]/75 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#e6cf9f]">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-serif font-normal text-4xl sm:text-5xl lg:text-[54px] leading-[1.1] tracking-tight mb-5 drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)]">
          <span className="text-gold-gradient">{title}</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-100/95 leading-relaxed max-w-2xl mx-auto mb-8 drop-shadow-[0_1px_10px_rgba(0,0,0,0.7)]">
          {description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#catering-inquiry"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_24px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all"
          >
            <span>Plan Your Event</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
          </a>
          <a
            href="#catering-services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#d4af63]/60 bg-[#14161D]/80 text-[#f6f1e7] text-xs font-semibold tracking-wide hover:border-[#d4af63] hover:text-[#e6cf9f] transition-all"
          >
            <span>Explore Our Catering</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
