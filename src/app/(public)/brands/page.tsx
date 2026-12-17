"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import BrandsPortfolioSection from "@/components/brands/BrandsPortfolioSection";
import AboutFooter from "@/components/about-us/AboutFooter";
import { fetchPageBySlug } from "@/lib/api";
import {
  DEFAULT_BRANDS_PAGE_CONTENT,
  type BrandsPageContent,
} from "@/lib/subpageContent";

export default function BrandsPage() {
  const [content, setContent] = useState<BrandsPageContent>(
    DEFAULT_BRANDS_PAGE_CONTENT
  );

  useEffect(() => {
    fetchPageBySlug("/brands").then((page) => {
      const sec = page?.sections as Partial<BrandsPageContent> | undefined;
      if (sec) {
        setContent({
          hero: { ...DEFAULT_BRANDS_PAGE_CONTENT.hero, ...sec.hero },
          portfolio: {
            ...DEFAULT_BRANDS_PAGE_CONTENT.portfolio,
            ...sec.portfolio,
          },
        });
      }
    });
  }, []);
  const { hero, portfolio } = content;
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-clip">
        {/* Top Hero Banner */}
        <section className="relative w-full bg-[#0C111B] text-white pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
          <Image
            src="/images/brands-hero-bg.jpg"
            alt=""
            fill
            priority
            unoptimized
            aria-hidden="true"
            className="pointer-events-none object-cover object-center opacity-85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C111B]/55 via-[#0C111B]/35 to-[#0C111B]/65"
          />

          {/* Delicate sweeping gold curves */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 420"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
          >
            <path
              d="M-20 40 C 80 210, 210 320, 420 410"
              stroke="#D4AF63"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <path
              d="M1460 280 C 1340 340, 1220 385, 1080 415"
              stroke="#D4AF63"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
          </svg>

          <Navbar />

          <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <span className="w-8 h-px bg-[#d4af63]/75" />
              <span className="text-[10.5px] font-medium tracking-[0.24em] uppercase text-[#e6cf9f]">
                {hero.eyebrow}
              </span>
              <span className="w-8 h-px bg-[#d4af63]/75" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-normal text-4xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.1] mb-4"
            >
              <span className="text-[#f6f1e7]">{hero.titleStart} </span>
              <span className="text-gold-gradient">{hero.titleHighlight}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-2xl mx-auto"
            >
              {hero.subtitle}
            </motion.p>
          </div>
        </section>

        <BrandsPortfolioSection content={portfolio} />

        <AboutFooter />
      </div>
    </MotionConfig>
  );
}
