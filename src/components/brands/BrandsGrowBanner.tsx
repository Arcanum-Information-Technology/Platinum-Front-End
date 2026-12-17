"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";

export function BrandsGrowBanner() {
  return (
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
  );
}
