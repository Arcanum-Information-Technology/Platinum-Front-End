"use client";

import { FadeIn } from "@/components/home/MotionPrimitives";
import BookingFormCard from "./booking/BookingFormCard";
import ConciergeBar from "./booking/ConciergeBar";
import OpeningHoursCard from "./booking/OpeningHoursCard";

import { DEFAULT_HOME_CONTENT, type HomePageContent } from "@/lib/homeContent";

export default function HomeBookingSection({
  content = DEFAULT_HOME_CONTENT.booking,
}: {
  content?: HomePageContent["booking"];
}) {
  return (
    <section
      id="reservations"
      className="relative w-full bg-[#F3ECE0] py-16 sm:py-24 border-t border-[#C9A45C]/25"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#C9A45C]/45 bg-white text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-5">
            {content.badge}
          </span>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-3">
            {content.titleStart} <span className="text-gold-dark">{content.titleHighlight}</span>
          </h2>

          <span
            aria-hidden="true"
            className="block w-14 h-px bg-gradient-to-r from-transparent via-[#B38728] to-transparent mx-auto mb-4"
          />

          <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed">
            {content.description}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-7">
          <OpeningHoursCard hours={content.openingHours} />
          <BookingFormCard />
        </div>

        <ConciergeBar content={content} />
      </div>
    </section>
  );
}
