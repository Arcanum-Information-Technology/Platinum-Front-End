"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  FadeIn,
  SlideIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";

const EDITORIAL_PILLARS = [
  {
    num: "01",
    title: "Multi-Brand Culinary Expertise",
    detail:
      "Menus crafted by the culinary teams behind Platinum Hospitality Management's signature dining concepts.",
  },
  {
    num: "02",
    title: "Tailored Catering Experiences",
    detail:
      "Every event is shaped around your occasion, guest profile, and the atmosphere of your venue.",
  },
  {
    num: "03",
    title: "Professional Hospitality Service",
    detail:
      "Composed, attentive teams trained to uphold refined standards from arrival to final course.",
  },
  {
    num: "04",
    title: "Quality Ingredients & Presentation",
    detail:
      "Thoughtfully sourced ingredients paired with elevated buffet, plated, and live station styling.",
  },
  {
    num: "05",
    title: "Attention to Every Detail",
    detail:
      "Seamless coordination across timing, tableware, and on-site flow so nothing is left to chance.",
  },
  {
    num: "06",
    title: "Event-Specific Menu Planning",
    detail:
      "Balanced menu curation tailored for corporate gatherings, official receptions, and private celebrations.",
  },
];

export default function CateringTrustSection() {
  return (
    <section className="relative w-full bg-[#FAF6EE] py-16 sm:py-24 border-t border-[#C9A45C]/25 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Asymmetric Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14 mb-16 sm:mb-20">
          <SlideIn direction="left" className="lg:col-span-6 relative pb-4 sm:pb-8">
            <div className="relative border border-[#C9A45C]/45 bg-[#FAF6EE] p-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#14161D]">
                <Image
                  src="/assets/Ladies Wedding/wedding 1.jpg"
                  alt="Chef presenting plated mezze at a gold-trimmed banquet table"
                  fill
                  unoptimized
                  className="object-cover object-top"
                />
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute -bottom-2 right-4 lg:-right-4 w-48 lg:w-56 border border-[#C9A45C]/55 bg-[#FAF6EE] p-1.5 shadow-[0_14px_34px_rgba(26,29,36,0.14)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#14161D]">
                <Image
                  src="/assets/JGE/phm125.jpg"
                  alt="Candlelit catering display with glassware and warm ambient lighting"
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>
            </motion.div>
          </SlideIn>

          <FadeIn className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#B38728]/80" />
              <span className="text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[#8A631D]">
                The Platinum Standard
              </span>
            </div>

            <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[46px] tracking-tight leading-[1.08] text-[#1A1D24] mb-3">
              Hospitality Beyond{" "}
              <span className="text-gold-dark">Expectations.</span>
            </h2>

            <p className="font-serif text-xl sm:text-2xl text-[#8A631D] mb-5">
              Every Detail. Exceptionally Considered.
            </p>

            <p className="text-[15px] sm:text-base text-[#2C313A] leading-relaxed mb-7 max-w-xl">
              True hospitality is felt in the quiet details—a thoughtfully
              composed menu, an unhurried table, and service that anticipates
              your guests before they ask.
            </p>

            <a
              href="#catering-inquiry"
              className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#9A6F21] hover:text-[#1A1D24] transition-colors"
            >
              <span>Discuss Your Occasion</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </FadeIn>
        </div>

        {/* Bottom 6 Pillars: Full-Width Architectural Editorial Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {EDITORIAL_PILLARS.map(({ num, title, detail }) => (
            <StaggerCard
              key={num}
              className="border-t-2 border-[#C9A45C]/45 hover:border-[#9A6F21] pt-5 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="font-serif text-3xl font-normal text-[#B38728] leading-none">
                  {num}
                </span>
                <span className="h-px flex-1 bg-[#C9A45C]/25" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#1A1D24] leading-snug mb-2">
                {title}
              </h3>
              <p className="text-[14.5px] text-[#2C313A] leading-relaxed">
                {detail}
              </p>
            </StaggerCard>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
