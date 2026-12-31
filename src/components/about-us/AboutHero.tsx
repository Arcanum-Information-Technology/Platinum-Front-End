"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Navbar, { type ModalMode } from "@/components/Navbar";
import { DEFAULT_ABOUT_CONTENT, type AboutPageContent } from "@/lib/aboutContent";

interface AboutHeroProps {
  onOpenModal?: (mode: ModalMode) => void;
  content?: AboutPageContent["hero"];
}

export default function AboutHero({
  onOpenModal,
  content = DEFAULT_ABOUT_CONTENT.hero,
}: AboutHeroProps) {
  return (
    <section className="relative min-h-[600px] lg:min-h-[660px] w-full flex flex-col justify-between overflow-hidden bg-[#0C111B] text-white">
      {/* Hero Background Image & Vignettes */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/hero-chef.jpg"
          alt="Executive chef plating a gourmet dish"
          fill
          priority
          unoptimized
          className="object-cover object-right lg:object-[78%_20%]"
        />

        {/* Left dark fade for crisp typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C111B] via-[#0C111B]/80 via-45% to-transparent"
        />

        {/* Top header readability fade */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0C111B]/75 to-transparent"
        />

        {/* Bottom subtle vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0C111B] to-transparent"
        />

        {/* Delicate sweeping gold curve on bottom-right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 660"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-80"
        >
          <defs>
            <linearGradient
              id="aboutHeroGold"
              x1="1440"
              y1="440"
              x2="940"
              y2="660"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E8C374" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#D4AF63" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M1450 470 C 1300 540, 1140 610, 930 655"
            stroke="url(#aboutHeroGold)"
            strokeWidth="1.35"
          />
        </svg>
      </div>

      {/* Navigation */}
      <Navbar onOpenModal={onOpenModal} />

      {/* Hero Left Content */}
      <div className="relative z-20 flex-1 flex items-center w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-14 sm:pt-32 sm:pb-20">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3.5 mb-5"
          >
            <span className="w-9 h-px bg-[#d4af63]/80" />
            <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#e6cf9f]">
              {content.eyebrow}
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="font-serif font-normal tracking-tight leading-[1.08] text-4xl sm:text-5xl lg:text-[56px] mb-5">
            <motion.span
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[#f6f1e7]"
            >
              {content.titleLine1}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="block text-gold-gradient pb-1"
            >
              {content.titleLine2}
            </motion.span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-[15px] text-slate-300/90 leading-relaxed max-w-md mb-8"
          >
            {content.subtitle}
          </motion.p>

          {/* Discover our story link */}
          <motion.a
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            href="#our-story"
            className="inline-flex items-center gap-3 group text-xs font-medium tracking-wide text-[#e6cf9f] hover:text-[#fce8b2] transition-colors"
          >
            <span className="w-8 h-8 rounded-full border border-[#d4af63]/60 flex items-center justify-center group-hover:border-[#f5da93] group-hover:bg-[#d4af63]/10 transition-all">
              <ArrowDown className="w-3.5 h-3.5 text-[#e4ba64] group-hover:translate-y-0.5 transition-transform" />
            </span>
            <span>{content.ctaText}</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
