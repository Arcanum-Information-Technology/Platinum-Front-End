"use client";

import { ArrowRight } from "lucide-react";
import { FadeIn, StaggerCard, StaggerContainer } from "@/components/home/MotionPrimitives";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Tell Us About Your Event",
    description:
      "Share your occasion, guest count, preferred date, and catering requirements through our enquiry form.",
  },
  {
    step: "02",
    title: "Create Your Catering Experience",
    description:
      "Discuss suitable menus, service options, and event requirements with our hospitality team.",
  },
  {
    step: "03",
    title: "Enjoy Your Occasion",
    description:
      "Experience thoughtfully planned catering and attentive service while focusing on your guests.",
  },
];

export default function CateringProcessSection() {
  return (
    <section className="relative w-full bg-[#F5EFE2] py-16 sm:py-20 border-t border-[#C9A45C]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="w-8 h-px bg-[#B38728]/70" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
              How It Works
            </span>
            <span className="w-8 h-px bg-[#B38728]/70" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[40px] tracking-tight text-[#1A1D24]">
            Your Event, <span className="text-gold-dark">Made Simple.</span>
          </h2>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {PROCESS_STEPS.map(({ step, title, description }) => (
            <StaggerCard
              key={step}
              className="relative rounded-2xl border border-[#C9A45C]/40 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="inline-block font-serif text-2xl font-semibold text-[#B38728] mb-3">
                  {step}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#1A1D24] mb-2.5">
                  {title}
                </h3>
                <p className="text-[13.5px] sm:text-sm text-[#373D48] leading-relaxed">
                  {description}
                </p>
              </div>
            </StaggerCard>
          ))}
        </StaggerContainer>

        <div className="text-center">
          <a
            href="#catering-inquiry"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_24px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all"
          >
            <span>Start Planning Your Event</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
          </a>
        </div>
      </div>
    </section>
  );
}
