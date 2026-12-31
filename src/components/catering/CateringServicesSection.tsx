"use client";

import Image from "next/image";
import { FadeIn } from "@/components/home/MotionPrimitives";
import type { CateringEventType } from "@/data/cateringServices";
import {
  DEFAULT_CATERING_FULL_CONTENT,
  type CateringFullContent,
} from "@/lib/cateringContent";
import DivisionPanel from "./services/DivisionPanel";

export default function CateringServicesSection({
  content = DEFAULT_CATERING_FULL_CONTENT.divisions,
  onSelectEventType,
}: {
  content?: CateringFullContent["divisions"];
  onSelectEventType: (type: CateringEventType) => void;
}) {
  return (
    <section
      id="catering-services"
      className="relative w-full bg-[#FAF6EE] py-18 sm:py-24 border-t border-[#C9A45C]/25 overflow-hidden"
    >
      <Image
        src="/images/catering/services-bg.jpg"
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FAF6EE]/20"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#B38728]/70" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
              {content.eyebrow}
            </span>
            <span className="w-8 h-px bg-[#B38728]/70" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-[#1A1D24] mb-4 leading-[1.1]">
            {content.titleStart}{" "}
            <span className="text-gold-dark">{content.titleHighlight}</span>
          </h2>

          <p className="text-[15px] sm:text-base text-[#2C313A] leading-relaxed">
            {content.description}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          {content.items.map((division, idx) => (
            <DivisionPanel
              key={division.number}
              division={division}
              index={idx}
              onSelect={onSelectEventType}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
