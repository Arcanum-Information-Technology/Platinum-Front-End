"use client";

import { CheckCircle2 } from "lucide-react";
import { FadeIn, StaggerCard, StaggerContainer } from "@/components/home/MotionPrimitives";

const BUYER_ASSURANCES = [
  {
    question: "Will the team understand our event requirements?",
    answer:
      "Every enquiry begins with a focused conversation around your occasion, schedule, and venue setting so our proposal aligns with your exact expectations.",
  },
  {
    question: "Will the food and presentation meet our standards?",
    answer:
      "Our menus draw from Platinum Hospitality Management's established restaurant concepts, pairing consistent culinary preparation with refined presentation.",
  },
  {
    question: "Can you accommodate our guests thoughtfully?",
    answer:
      "We tailor menu selections and service styles to suit corporate delegates, family celebrations, and formal receptions with care for guest preferences.",
  },
  {
    question: "Can we entrust the event flow to your team?",
    answer:
      "From setup coordination to attentive service throughout your gathering, our team manages the hospitality details so you can focus on your guests.",
  },
];

export default function CateringWhyChooseSection() {
  return (
    <section className="relative w-full bg-[#FAF6EE] py-16 sm:py-20 border-t border-[#C9A45C]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="w-8 h-px bg-[#B38728]/70" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
              Why Choose PHM
            </span>
            <span className="w-8 h-px bg-[#B38728]/70" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[40px] tracking-tight text-[#1A1D24] mb-3">
            More Than Catering.{" "}
            <span className="text-gold-dark">An Experience Worth Remembering.</span>
          </h2>

          <p className="text-[15px] text-[#373D48] leading-relaxed">
            Choosing a catering partner means trusting them with your guests&apos;
            experience. Here is how we give you clarity and confidence from the
            first conversation.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {BUYER_ASSURANCES.map(({ question, answer }) => (
            <StaggerCard
              key={question}
              className="rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-7 shadow-sm hover:border-[#B38728]/70 transition-all"
            >
              <div className="flex items-start gap-3 mb-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#9A6F21] shrink-0 mt-0.5" />
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1A1D24] leading-snug">
                  {question}
                </h3>
              </div>
              <p className="text-[13.5px] sm:text-sm text-[#373D48] leading-relaxed pl-8">
                {answer}
              </p>
            </StaggerCard>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
