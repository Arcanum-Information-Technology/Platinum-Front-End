"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Navbar, { type ModalMode } from "@/components/Navbar";
import HomeBrandsBar from "@/components/home/HomeBrandsBar";

interface HomeHeroProps {
  onOpenModal: (mode: ModalMode) => void;
}

export default function HomeHero({ onOpenModal }: HomeHeroProps) {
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
          className="absolute inset-0 h-full w-full object-cover object-[66%_90%] scale-[1.22] origin-[68%_86%] sm:scale-100 sm:object-center lg:object-right"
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
          className="absolute inset-x-0 bottom-0 h-40 sm:h-52 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/65 via-45% to-transparent"
        />

        {/* Delicate sweeping gold curves */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 800"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-80"
        >
          <defs>
            <linearGradient
              id="goldWaveLeft"
              x1="0"
              y1="540"
              x2="620"
              y2="680"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E8C374" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#D4AF63" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#D4AF63" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="goldWaveRight"
              x1="1440"
              y1="620"
              x2="980"
              y2="800"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E8C374" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#D4AF63" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="goldArcTopRight"
              x1="1440"
              y1="120"
              x2="1120"
              y2="420"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E8C374" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#D4AF63" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M1440 135 C 1365 225, 1265 305, 1140 375"
            stroke="url(#goldArcTopRight)"
            strokeWidth="1.2"
          />
          <path
            d="M-10 545 C 195 600, 325 660, 620 650"
            stroke="url(#goldWaveLeft)"
            strokeWidth="1.75"
          />
          <path
            d="M-10 705 C 175 685, 315 620, 520 632"
            stroke="url(#goldWaveLeft)"
            strokeWidth="0.9"
            opacity="0.7"
          />
          <path
            d="M1450 660 C 1295 720, 1160 770, 960 795"
            stroke="url(#goldWaveRight)"
            strokeWidth="1.6"
          />
          <path
            d="M1450 688 C 1315 740, 1195 782, 1020 800"
            stroke="url(#goldWaveRight)"
            strokeWidth="0.85"
            opacity="0.65"
          />
        </svg>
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
              UAE-Based F&amp;B Management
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
                Your Strategic Partner
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="block text-gold-gradient pb-1"
              >
                in Culinary Excellence
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-lg mb-8"
          >
            We refine, optimize, and elevate food &amp; beverage businesses
            through quality, operational expertise, and sustainable growth.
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
              <span>Explore Our Brands</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => onOpenModal("catering")}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0C111B]/55 border border-[#d4af63]/50 backdrop-blur-sm text-slate-100 text-xs font-medium tracking-wide hover:border-[#f5da93] hover:bg-[#d4af63]/15 transition-all cursor-pointer"
            >
              <span>Our Catering Services</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#e4ba64]" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Portfolio Brands & 3-Column Services Bar */}
      <HomeBrandsBar />
    </section>
  );
}
