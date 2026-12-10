"use client";

import Link from "next/link";
import { FadeIn } from "@/components/home/MotionPrimitives";

export default function AboutPageBanner() {
  return (
    <section className="relative w-full bg-[#FAF6EE] py-14 sm:py-18 border-t border-[#C9A45C]/25">
      <FadeIn className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
        {/* Breadcrumb */}
        <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.22em] uppercase mb-5">
          <Link
            href="/"
            className="text-[#6B717E] hover:text-[#8A631D] transition-colors"
          >
            Home
          </Link>
          <span aria-hidden="true" className="text-[#B38728]">
            &bull;
          </span>
          <span className="text-[#8A631D]">About Us</span>
        </div>

        {/* Pill Badge */}
        <div className="mb-5">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#C9A45C]/45 bg-[#EFE6D5] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D]">
            Our Identity &amp; Purpose
          </span>
        </div>

        {/* Headline */}
        <h2 className="font-serif font-bold text-3xl sm:text-5xl leading-[1.1] tracking-tight text-[#1A1D24] mb-4">
          About Platinum Hospitality
          <span className="block text-gold-dark">Management</span>
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed max-w-2xl mx-auto">
          A premier UAE-based food and beverage management company dedicated to
          creating, operating, and elevating exceptional dining concepts.
        </p>
      </FadeIn>
    </section>
  );
}
