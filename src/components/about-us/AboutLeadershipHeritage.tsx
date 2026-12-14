"use client";

import Image from "next/image";
import { SlideIn } from "@/components/home/MotionPrimitives";

export default function AboutLeadershipHeritage() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25">
      <Image
        src="/images/about-heritage-bg.jpg"
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FAF6EE]/40"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left: Leadership Heritage & Executive Vision */}
          <SlideIn direction="left" className="lg:col-span-6">
            <span className="inline-block px-3.5 py-1 rounded-full border border-[#C9A45C]/45 bg-white text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-4">
              Leadership Heritage
            </span>

            <h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-[34px] leading-[1.15] tracking-tight text-[#1A1D24] mb-4">
              Platinum Hospitality Management
            </h2>

            <p className="text-xs sm:text-sm text-[#4A4F5A] leading-relaxed mb-7">
              Platinum Hospitality Management is a UAE-based food and beverage
              management company dedicated to creating, operating, and elevating
              exceptional dining concepts. As a trusted partner in the
              hospitality industry, we specialize in delivering refined culinary
              experiences supported by strong operational expertise and
              sustainable growth strategies.
            </p>

            {/* Executive Vision Card */}
            <div className="rounded-2xl border border-[#C9A45C]/40 bg-white p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-10 h-10 rounded-full border border-[#C9A45C]/50 bg-[#EFE6D5] text-[#8A631D] font-serif font-bold text-xs tracking-wider flex items-center justify-center shrink-0">
                  PH
                </div>
                <div>
                  <p className="font-serif text-sm font-semibold text-[#1A1D24]">
                    Executive Vision
                  </p>
                  <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#8A631D] mt-0.5">
                    CEO &amp; Founder Platinum Hospitality
                  </p>
                </div>
              </div>

              <blockquote className="border-l-2 border-[#B38728] pl-3.5 italic text-xs sm:text-[13px] text-[#343942] leading-relaxed">
                &ldquo;We believe hospitality goes beyond food. It&apos;s about
                consistency, experience, and long-term value — delivered through
                thoughtful management and refined execution.&rdquo;
              </blockquote>
            </div>
          </SlideIn>

          {/* Right: Artisanal Panini Framed Image */}
          <SlideIn direction="right" delay={0.1} className="lg:col-span-6">
            <div className="rounded-2xl border border-[#C9A45C]/35 bg-white p-2.5 shadow-[0_20px_50px_rgba(26,29,36,0.08)]">
              <div className="relative aspect-[16/11] w-full rounded-xl overflow-hidden">
                <Image
                  src="/images/company-overview-art.jpg"
                  alt="Artisanal Panini with spinach leaves, tomatoes and melted cheese"
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D1119]/90 via-[#0D1119]/40 to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#121620]/85 backdrop-blur-md border border-white/15 px-4 py-2.5">
                  <p className="font-serif text-xs text-[#FAF6EE]">
                    Artisanal Panini with spinach leaves, tomatoes &amp; melted
                    cheese
                  </p>
                </div>
              </div>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
