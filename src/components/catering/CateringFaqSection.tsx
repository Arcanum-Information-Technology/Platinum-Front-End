"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";

const CATERING_FAQS = [
  {
    q: "Can menus be customized for our event?",
    a: "Yes. Every catering proposal is tailored around your event format, guest profile, and culinary preferences, drawing from Platinum Hospitality Management's dining concepts.",
  },
  {
    q: "Do you accommodate dietary preferences and restrictions?",
    a: "Please share any dietary requirements or preferences in your enquiry so our culinary team can plan suitable options for your guests.",
  },
  {
    q: "How does the catering quotation process work?",
    a: "Once you submit your event details—date, location, estimated guest count, and event type—our team reviews your requirements and prepares a tailored quotation.",
  },
  {
    q: "Are service staff and setup arrangements included?",
    a: "Yes, we coordinate presentation, setup, and hospitality service options based on your venue and event style. Specific logistics are confirmed during consultation.",
  },
  {
    q: "Which UAE locations and guest capacities do you serve?",
    a: "Include your emirate, venue, and estimated guest count in the enquiry form below so our team can confirm availability and operational arrangements for your location.",
  },
  {
    q: "How far in advance should we book catering?",
    a: "We recommend reaching out as soon as your event date and guest estimate are clear so our team has ample time to coordinate menus and logistics.",
  },
];

export default function CateringFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative w-full bg-[#FAF6EE] py-16 sm:py-20 border-t border-[#C9A45C]/25">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="w-8 h-px bg-[#B38728]/70" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
              Common Questions
            </span>
            <span className="w-8 h-px bg-[#B38728]/70" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl tracking-tight text-[#1A1D24]">
            Frequently Asked <span className="text-gold-dark">Questions</span>
          </h2>
        </FadeIn>

        <div className="space-y-3">
          {CATERING_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-[#C9A45C]/35 bg-white overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left cursor-pointer"
                >
                  <span className="font-serif text-base sm:text-lg font-medium text-[#1A1D24]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#9A6F21] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-4 pt-0 text-[13.5px] sm:text-sm text-[#373D48] leading-relaxed border-t border-[#F3ECE0]">
                    <p className="pt-3">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
