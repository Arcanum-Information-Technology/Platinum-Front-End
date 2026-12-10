"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, UtensilsCrossed } from "lucide-react";
import type { ModalMode } from "@/components/Navbar";
import { SlideIn } from "@/components/home/MotionPrimitives";

interface HomeCateringSectionProps {
  onOpenModal: (mode: ModalMode) => void;
}

const CATERING_HIGHLIGHTS = [
  "Corporate Galas, Summits & Diplomatic Receptions",
  "Bespoke Private Dining & Luxury Celebrations",
  "Full-Service Culinary & Hospitality Staffing",
];

export default function HomeCateringSection({
  onOpenModal,
}: HomeCateringSectionProps) {
  return (
    <section
      id="catering"
      className="relative w-full bg-[#FAF6EE] border-t border-[#C9A45C]/25"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        {/* Left: Luxury Dining Room Image */}
        <SlideIn
          direction="left"
          className="relative min-h-[360px] sm:min-h-[440px] lg:min-h-[500px] w-full overflow-hidden"
        >
          <Image
            src="/images/hero-dining.jpg"
            alt="Luxury fine dining room overlooking Dubai skyline"
            fill
            unoptimized
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#FAF6EE] to-transparent"
          />
        </SlideIn>

        {/* Right: Catering Editorial */}
        <SlideIn
          direction="right"
          delay={0.1}
          className="flex items-center px-6 sm:px-12 lg:px-16 xl:px-20 py-14 sm:py-16 lg:py-20 bg-[#FAF6EE]"
        >
          <div className="max-w-lg">
            <div className="flex items-center gap-3.5 mb-4">
              <span className="w-8 h-px bg-[#B38728]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8A631D]">
                Catering &amp; Events
              </span>
            </div>

            <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight mb-5">
              <span className="block text-[#1A1D24]">
                Bespoke Culinary Craft
              </span>
              <span className="block text-gold-dark">
                For Every Occasion.
              </span>
            </h2>

            <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed mb-6">
              From executive summits to grand private celebrations across the
              UAE, our catering division delivers curated menus, seamless
              logistics, and white-glove service.
            </p>

            <ul className="space-y-3 mb-8">
              {CATERING_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-xs sm:text-sm text-[#2C313A]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#9A6F21] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onOpenModal("catering")}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_24px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all cursor-pointer"
            >
              <UtensilsCrossed className="w-3.5 h-3.5 text-[#0d121c]" />
              <span>Request Catering Proposal</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
            </button>
          </div>
        </SlideIn>
      </div>
    </section>
  );
}
