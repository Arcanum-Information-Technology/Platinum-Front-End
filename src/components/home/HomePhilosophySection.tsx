"use client";

import Image from "next/image";
import { FadeIn } from "@/components/home/MotionPrimitives";

import { DEFAULT_HOME_CONTENT, type HomePageContent } from "@/lib/homeContent";

export default function HomePhilosophySection({
  content = DEFAULT_HOME_CONTENT.philosophy,
}: {
  content?: HomePageContent["philosophy"];
}) {
  return (
    <section
      id="core-philosophy"
      className="relative w-full bg-[#FAF6EE] py-20 sm:py-28 border-t border-[#C99A3D]/25 overflow-hidden"
    >
      {/* Luxury Cream & Gold Dining Room Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/philosophy-bg.jpg"
          alt=""
          fill
          unoptimized
          className="object-cover object-center"
        />
        {/* Airy top-center luminance veil for heading legibility */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_24%,rgba(255,252,246,0.86)_0%,rgba(255,250,242,0.52)_48%,rgba(255,250,242,0.12)_100%)]" />
        {/* Soft bottom fade into surrounding cream sections */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FAF6EE] via-[#FAF6EE]/70 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FAF6EE]/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
        <FadeIn>
          <span className="inline-block px-5 py-1.5 rounded-full border border-[#C99A3D]/45 bg-[#FFF9F0]/90 shadow-[0_2px_12px_rgba(156,112,36,0.08)] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#9C7024] mb-5">
            {content.badge}
          </span>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-[#1A1D24] mb-3.5">
            {content.titleStart}{" "}
            <span className="gold-text">{content.titleHighlight}</span>
          </h2>

          <p className="text-sm sm:text-[15px] text-[#4A453D] leading-relaxed max-w-2xl mx-auto mb-10 sm:mb-12">
            {content.subtitle}
          </p>
        </FadeIn>

        <FadeIn
          delay={0.12}
          className="relative rounded-2xl border border-[#C99A3D]/35 bg-[#FFFDF9]/82 backdrop-blur-md px-6 py-10 sm:px-14 sm:py-12 shadow-[0_24px_65px_rgba(70,45,10,0.12),inset_0_1px_0_rgba(255,255,255,0.92)]"
        >
          {/* Decorative Gold Scalloped Seal Quote Badge */}
          <div className="relative w-14 h-14 mx-auto mb-6 flex items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              className="absolute inset-0 w-full h-full text-[#C99A3D]"
              aria-hidden="true"
            >
              <circle
                cx="32"
                cy="32"
                r="29"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="2.5 2.5"
                opacity="0.75"
              />
              <circle
                cx="32"
                cy="32"
                r="25"
                stroke="currentColor"
                strokeWidth="0.9"
                opacity="0.55"
              />
            </svg>
            <div className="relative w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center shadow-[0_6px_18px_rgba(156,112,36,0.28)]">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 text-white"
                aria-hidden="true"
              >
                <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
              </svg>
            </div>
          </div>

          <blockquote className="font-serif italic text-lg sm:text-[23px] text-[#1A1D24] leading-[1.6] max-w-2xl mx-auto mb-7">
            &ldquo;From high-quality culinary solutions to seamless management,
            we ensure consistency, efficiency, and profitability at every
            step.&rdquo;
          </blockquote>

          <span
            aria-hidden="true"
            className="block w-16 h-px bg-gradient-to-r from-transparent via-[#C99A3D]/75 to-transparent mx-auto mb-4"
          />

          <p className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9C7024]">
            Platinum Hospitality Management Leadership
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
