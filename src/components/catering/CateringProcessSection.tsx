"use client";

import ResponsiveSectionBg from "@/components/ResponsiveSectionBg";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageSquare,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";
import {
  DEFAULT_CATERING_FULL_CONTENT,
  type CateringFullContent,
} from "@/lib/cateringContent";

const STEP_ICONS = [MessageSquare, UtensilsCrossed, Sparkles];

export default function CateringProcessSection({
  content = DEFAULT_CATERING_FULL_CONTENT.process,
}: {
  content?: CateringFullContent["process"];
}) {
  return (
    <section className="relative w-full bg-[#F5EFE2] py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden">
      <ResponsiveSectionBg
        src="/images/catering/process-bg.jpg"
        opacityClassName="opacity-95"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="w-8 h-px bg-[#B38728]/70" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
              {content.eyebrow}
            </span>
            <span className="w-8 h-px bg-[#B38728]/70" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-3">
            {content.titleStart}{" "}
            <span className="text-gold-dark">{content.titleHighlight}</span>
          </h2>

          <p className="text-[15px] sm:text-base text-[#2C313A] leading-relaxed">
            {content.description}
          </p>
        </FadeIn>

        {/* Desktop & Tablet: Horizontal 3-Step Timeline */}
        <div className="hidden md:block relative mb-14">
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-6 left-[16%] right-[16%] h-px bg-gradient-to-r from-[#C9A45C]/40 via-[#B38728] to-[#C9A45C]/40 origin-left"
          />

          <div className="grid grid-cols-3 gap-8 lg:gap-12">
            {content.steps.map(({ step, title, description }, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.9,
                  delay: idx * 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="relative z-10 flex items-center gap-2.5 bg-[#F5EFE2] px-4 h-12 mb-5">
                  <span className="font-serif text-lg font-semibold text-[#9A6F21]">
                    {step}
                  </span>
                  <span className="w-4 h-px bg-[#C9A45C]/70" />
                  <Icon
                    className="w-4 h-4 text-[#8A631D] group-hover:scale-110 transition-transform duration-300"
                    strokeWidth={1.6}
                  />
                </div>

                <h3 className="font-serif text-xl lg:text-[22px] font-normal text-[#1A1D24] mb-2">
                  {title}
                </h3>
                <p className="text-[14.5px] text-[#2C313A] leading-relaxed max-w-xs">
                  {description}
                </p>
              </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile: Vertical Timeline */}
        <div className="md:hidden relative pl-6 mb-12 space-y-8">
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-3 top-2 bottom-2 w-px bg-[#C9A45C]/60 origin-top"
          />

          {content.steps.map(({ step, title, description }, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            return (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-5"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[17px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#B38728] ring-4 ring-[#F5EFE2]"
              />
              <div className="flex items-center gap-2 mb-1">
                <span className="font-serif text-sm font-semibold text-[#9A6F21]">
                  Step {step}
                </span>
                <Icon className="w-3.5 h-3.5 text-[#8A631D]" strokeWidth={1.6} />
              </div>
              <h3 className="font-serif text-xl font-normal text-[#1A1D24] mb-1">
                {title}
              </h3>
              <p className="text-sm text-[#2C313A] leading-relaxed">
                {description}
              </p>
            </motion.div>
            );
          })}
        </div>

        <FadeIn delay={0.15} className="text-center">
          <p className="font-serif italic text-base sm:text-lg text-[#5A4B32] mb-5">
            {content.quote}
          </p>
          <a
            href="#catering-inquiry"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-[0.12em] uppercase shadow-[0_6px_22px_rgba(204,154,60,0.24)] hover:brightness-105 transition-all"
          >
            <span>{content.ctaText}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0d121c] group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
