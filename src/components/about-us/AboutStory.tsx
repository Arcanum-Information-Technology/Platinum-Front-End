"use client";

import Image from "next/image";
import { Leaf } from "lucide-react";
import { SlideIn } from "@/components/home/MotionPrimitives";

export default function AboutStory() {
  return (
    <section
      id="our-story"
      className="relative w-full bg-[#FAF6EE] border-t border-[#C9A45C]/25"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        {/* Left: Close-up Plating Image */}
        <SlideIn
          direction="left"
          className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] w-full overflow-hidden"
        >
          <Image
            src="/images/about-plating.jpg"
            alt="Chef delicately garnishing a gourmet dish"
            fill
            unoptimized
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#FAF6EE] to-transparent"
          />
        </SlideIn>

        {/* Right: Editorial Story */}
        <SlideIn
          direction="right"
          delay={0.1}
          className="flex items-center px-6 sm:px-12 lg:px-16 xl:px-20 py-14 sm:py-16 lg:py-20 bg-[#FAF6EE]"
        >
          <div className="max-w-lg">
            <div className="flex items-center gap-3.5 mb-4">
              <span className="w-8 h-px bg-[#B38728]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8A631D]">
                Who We Are
              </span>
            </div>

            <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight mb-5">
              <span className="block text-[#1A1D24]">
                More Than Hospitality.
              </span>
              <span className="block text-gold-dark">We Build Brands.</span>
            </h2>

            <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed mb-8">
              Platinum Hospitality is a UAE-based F&amp;B management company
              powering successful brands like Shakespeare, Otantik Cafe &amp;
              Restaurant, Chinese Connection, Gibran &amp; Co, Istanbul
              Tantouni, Shawarma King, and BOGO. With decades of experience, we
              deliver tailored strategies that enhance quality, streamline
              efficiency, and drive sustainable growth.
            </p>

            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#C9A45C]/45 bg-white shadow-sm">
              <Leaf className="w-3.5 h-3.5 text-[#9A6F21]" strokeWidth={1.6} />
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8A631D]">
                UAE-Based F&amp;B Management
              </span>
            </div>
          </div>
        </SlideIn>
      </div>
    </section>
  );
}
