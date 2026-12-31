"use client";

import Image from "next/image";
import { FadeIn } from "@/components/home/MotionPrimitives";
import type { CateringEventType } from "@/data/cateringServices";
import CorporateCateringCard from "./services/CorporateCateringCard";
import PrivateCateringCard from "./services/PrivateCateringCard";
import OfficialCateringCard from "./services/OfficialCateringCard";

export default function CateringServicesSection({
  onSelectEventType,
}: {
  onSelectEventType: (type: CateringEventType) => void;
}) {
  return (
    <section
      id="catering-services"
      className="relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden"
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
        className="pointer-events-none absolute inset-0 bg-[#FAF6EE]/15"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#B38728]/70" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
              Our Catering Divisions
            </span>
            <span className="w-8 h-px bg-[#B38728]/70" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-3">
            Tailored Hospitality for{" "}
            <span className="text-gold-dark">Every Occasion</span>
          </h2>

          <span
            aria-hidden="true"
            className="block w-14 h-px bg-gradient-to-r from-transparent via-[#B38728] to-transparent mx-auto mb-4"
          />

          <p className="text-[15px] sm:text-base text-[#2C313A] leading-relaxed">
            Choose the catering division that fits your occasion—each backed by
            our culinary houses and dedicated hospitality coordination.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <CorporateCateringCard onSelect={onSelectEventType} />
          <PrivateCateringCard onSelect={onSelectEventType} />
          <OfficialCateringCard onSelect={onSelectEventType} />
        </div>
      </div>
    </section>
  );
}
