"use client";

import Image from "next/image";
import {
  ConciergeBell,
  Gem,
  Layers,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";
import type { CateringEventType } from "@/data/cateringServices";
import {
  DEFAULT_CATERING_FULL_CONTENT,
  type CateringFullContent,
} from "@/lib/cateringContent";
import CateringInquiryForm from "./inquiry/CateringInquiryForm";

const REASSURANCE_ITEMS = [
  { icon: UtensilsCrossed, label: "Curated Menus" },
  { icon: Users, label: "Dedicated Hospitality Team" },
  { icon: Layers, label: "Tailored Event Experiences" },
  { icon: Gem, label: "Thoughtful Presentation" },
];

export default function CateringInquirySection({
  content = DEFAULT_CATERING_FULL_CONTENT.inquiry,
  selectedEventType,
}: {
  content?: CateringFullContent["inquiry"];
  selectedEventType?: CateringEventType;
}) {
  return (
    <section
      id="catering-inquiry"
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
        className="pointer-events-none absolute inset-0 bg-[#FAF6EE]/15"
      />

      <div className="relative z-10 max-w-[1220px] mx-auto px-0 sm:px-8 lg:px-10">
        <FadeIn className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left (50%): Dark Luxury Photographic Panel */}
          <div className="lg:col-span-6 relative z-10 bg-[#1C1915] text-[#F8F3E9] rounded-none sm:rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none lg:my-4 p-6 sm:p-10 lg:pr-14 flex flex-col justify-start min-h-[440px] lg:min-h-[600px] overflow-hidden shadow-[0_20px_50px_rgba(26,29,36,0.16)]">
            <Image
              src="/images/catering/inquiry-table-bg.jpg"
              alt="Luxury candlelit banquet table with white florals and gold cutlery"
              fill
              unoptimized
              className="pointer-events-none object-cover object-bottom"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1C1915]/95 via-[#1C1915]/82 via-52% to-[#1C1915]/10"
            />

            <div className="relative z-10 text-center max-w-lg mx-auto">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#D4AF63]/80" />
                <span className="text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[#E6CF9F]">
                  {content.eyebrow}
                </span>
                <span className="w-8 h-px bg-[#D4AF63]/80" />
              </div>

              <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-[1.1] text-[#F8F3E9] mb-4">
                {content.titleStart}{" "}
                <span className="block italic text-gold-gradient">
                  {content.titleHighlight}
                </span>
              </h2>

              <p className="text-sm sm:text-[15px] text-[#E5DAC8]/95 leading-relaxed mb-7">
                {content.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 sm:divide-x sm:divide-[#D4AF63]/25 pt-2">
                {REASSURANCE_ITEMS.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center text-center px-2"
                  >
                    <Icon
                      className="w-5 h-5 text-[#D4AF63] mb-2"
                      strokeWidth={1.5}
                    />
                    <span className="text-[11px] font-medium text-[#F8F3E9]/95 leading-snug">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right (50%): Framed Warm Ivory Form Card Overlapping Left Panel */}
          <div className="lg:col-span-6 relative z-20 lg:-ml-8 rounded-none sm:rounded-b-2xl lg:rounded-2xl border-y sm:border border-[#C9A45C]/65 bg-gradient-to-r from-[#FCF9F2]/80 via-[#FCF9F2]/94 to-[#FCF9F2]/98 backdrop-blur-md p-5 sm:p-9 lg:p-10 text-[#1A1D24] shadow-[0_24px_60px_rgba(140,98,24,0.14)]">
            <span
              aria-hidden="true"
              className="hidden lg:flex absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border border-[#C9A45C]/65 bg-[#FCF9F2] items-center justify-center text-[#9A6F21] shadow-sm"
            >
              <ConciergeBell className="w-5 h-5" strokeWidth={1.5} />
            </span>

            <div className="text-center mb-6 pt-1">
              <h3 className="font-serif font-normal text-3xl sm:text-[34px] text-[#1A1D24] leading-tight">
                {content.formTitle}
              </h3>
              <div className="inline-flex items-center gap-3 mt-1.5">
                <span className="w-8 h-px bg-[#C9A45C]/70" />
                <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
                  {content.formSubtitle}
                </span>
                <span className="w-8 h-px bg-[#C9A45C]/70" />
              </div>
            </div>

            <CateringInquiryForm selectedEventType={selectedEventType} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
