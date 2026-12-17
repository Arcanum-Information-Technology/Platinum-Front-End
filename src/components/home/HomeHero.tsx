"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Navbar, { type ModalMode } from "@/components/Navbar";
import HomeBrandsBar from "@/components/home/HomeBrandsBar";
import { HomeHeroWaves } from "./HomeHeroWaves";

import { DEFAULT_HOME_CONTENT, type HomePageContent } from "@/lib/homeContent";

interface HomeHeroProps {
  onOpenModal?: (mode: ModalMode) => void;
  content?: HomePageContent["hero"];
}

export default function HomeHero({
  onOpenModal,
  content = DEFAULT_HOME_CONTENT.hero,
}: HomeHeroProps) {
  return (
    <section className="relative min-h-[92svh] sm:min-h-screen w-full overflow-hidden bg-[#0B0D12] text-white flex flex-col justify-between">
      {/* Background Video + Atmospheric Vignettes */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[62svh] sm:inset-0 sm:h-full z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero-chef.jpg"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[50%_100%] sm:object-center lg:object-right"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Subtle left-side fade so left text stays crisp without darkening the video */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0D12]/75 via-[#0B0D12]/35 via-42% to-transparent"
        />

        {/* Light top header readability fade */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0B0D12]/65 to-transparent"
        />

        {/* Subtle bottom fade for brands & services readability */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 sm:h-52 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/45 sm:via-[#0B0D12]/65 via-45% to-transparent"
        />

        {/* Delicate sweeping gold curves */}
        <HomeHeroWaves />
      </div>

      {/* Top Navigation */}
      <Navbar onOpenModal={onOpenModal} />

      {/* Left-Aligned Hero Content */}
      <div
        id="home"
        className="relative z-20 flex-1 flex items-center w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-22 pb-8 sm:pt-28 sm:pb-14"
      >
        <div className="max-w-xl lg:max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3.5 mb-4 sm:mb-5"
          >
            <span className="w-9 h-px bg-[#d4af63]/80" />
            <span className="text-[10.5px] sm:text-[11px] font-medium tracking-[0.24em] uppercase text-[#e6cf9f]">
              {content.eyebrow}
            </span>
          </motion.div>

          <h1 className="font-serif font-normal tracking-tight leading-[1.08] text-3xl sm:text-5xl lg:text-[60px] mb-4 sm:mb-5">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[#f6f1e7]"
              >
                {content.titleLine1}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="block text-gold-gradient pb-1"
              >
                {content.titleLine2}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-lg mb-8"
          >
            {content.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#our-brands"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_26px_rgba(228,186,100,0.32)] hover:brightness-105 transition-all"
            >
              <span>{content.primaryCta}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
            </motion.a>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/catering"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0C111B]/55 border border-[#d4af63]/50 backdrop-blur-sm text-slate-100 text-xs font-medium tracking-wide hover:border-[#f5da93] hover:bg-[#d4af63]/15 transition-all"
              >
                <span>{content.secondaryCta}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#e4ba64]" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Portfolio Brands & 3-Column Services Bar */}
      <HomeBrandsBar />
    </section>
  );
}
