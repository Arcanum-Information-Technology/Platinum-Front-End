"use client";

import Image from "next/image";
import { FadeIn } from "@/components/home/MotionPrimitives";
import CateringInquiryForm from "./inquiry/CateringInquiryForm";

export default function CateringInquirySection() {
  return (
    <section
      id="catering-inquiry"
      className="relative w-full bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden"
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,164,92,0.14),_transparent_70%)]"
      />
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#B38728]/70" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
              Request A Proposal
            </span>
            <span className="w-8 h-px bg-[#B38728]/70" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-3">
            Plan Your <span className="text-gold-dark">Catering Event</span>
          </h2>

          <span
            aria-hidden="true"
            className="block w-14 h-px bg-gradient-to-r from-transparent via-[#B38728] to-transparent mx-auto mb-4"
          />

          <p className="text-sm text-[#4A4F5A] leading-relaxed mb-5">
            Share your event requirements and our catering specialists will
            prepare a tailored menu and hospitality proposal.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium text-[#7A591D]">
            <span>24-Hour Proposal Turnaround</span>
            <span aria-hidden="true" className="text-[#C9A45C]">&bull;</span>
            <span>Dedicated Event Director</span>
            <span aria-hidden="true" className="text-[#C9A45C]">&bull;</span>
            <span>UAE-Wide Coverage</span>
          </div>
        </FadeIn>

        <FadeIn
          delay={0.1}
          className="relative rounded-2xl border border-[#C9A45C]/45 bg-white p-6 sm:p-10 shadow-[0_22px_55px_rgba(140,98,24,0.09)] overflow-hidden"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF63]/80 to-transparent"
          />
          <CateringInquiryForm />
        </FadeIn>
      </div>
    </section>
  );
}
