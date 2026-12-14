"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";
import type { BrandItem } from "@/data/brands";

export default function BrandAboutSection({ brand }: { brand: BrandItem }) {
  return (
    <section className="relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left: Framed Brand Image + Logo Badge */}
          <FadeIn className="lg:col-span-6 relative">
            <div className="relative rounded-2xl border-2 border-[#D4AF63]/45 bg-white p-2 shadow-[0_24px_65px_rgba(140,98,24,0.12)]">
              <div className="relative aspect-[16/11] w-full rounded-xl overflow-hidden bg-[#0B0D12]">
                <Image
                  src={brand.photo}
                  alt={brand.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 right-6 w-20 h-20 rounded-xl border border-[#D4AF63]/50 bg-white p-2 shadow-lg flex items-center justify-center">
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  width={72}
                  height={72}
                  unoptimized
                  className="object-contain"
                />
              </div>
            </div>
          </FadeIn>

          {/* Right: About Text */}
          <FadeIn className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="w-8 h-px bg-[#B38728]/75" />
              <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#9A6F21]">
                {brand.name} &bull; {brand.category}
              </span>
            </div>

            <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-[1.12] mb-4">
              <span className="text-[#1A1D24]">About </span>
              <span className="text-gold-dark">{brand.name}</span>
            </h2>

            <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed mb-7">
              {brand.description}
            </p>

            <a
              href={brand.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_24px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all"
            >
              <span>Visit {brand.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#0d121c]" />
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
