"use client";

import {
  ChefHat,
  ClipboardList,
  Gem,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { FadeIn, StaggerCard, StaggerContainer } from "@/components/home/MotionPrimitives";

const TRUST_STRENGTHS = [
  {
    icon: ChefHat,
    title: "Multi-Brand Culinary Expertise",
    description:
      "Menus crafted by the culinary teams behind Platinum Hospitality Management's distinctive dining concepts.",
  },
  {
    icon: Sparkles,
    title: "Tailored Catering Experiences",
    description:
      "Every event is shaped around your occasion, guest profile, venue setting, and hospitality goals.",
  },
  {
    icon: Users,
    title: "Professional Hospitality Service",
    description:
      "Attentive, composed service teams trained to uphold refined standards from arrival to final course.",
  },
  {
    icon: Gem,
    title: "Quality Ingredients & Presentation",
    description:
      "Thoughtfully sourced ingredients paired with elevated buffet, plated, and live station styling.",
  },
  {
    icon: ShieldCheck,
    title: "Attention to Every Detail",
    description:
      "Structured coordination across timing, tableware, and on-site flow so nothing is left to chance.",
  },
  {
    icon: ClipboardList,
    title: "Event-Specific Menu Planning",
    description:
      "Balanced menu curation designed to suit formal delegations, business summits, and family celebrations.",
  },
];

export default function CateringTrustSection() {
  return (
    <section className="relative w-full bg-[#F5EFE2] py-14 sm:py-18 border-t border-[#C9A45C]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="w-8 h-px bg-[#B38728]/70" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
              The Platinum Standard
            </span>
            <span className="w-8 h-px bg-[#B38728]/70" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[40px] tracking-tight text-[#1A1D24] mb-3">
            Exceptional Hospitality,{" "}
            <span className="text-gold-dark">Thoughtfully Delivered.</span>
          </h2>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TRUST_STRENGTHS.map(({ icon: Icon, title, description }) => (
            <StaggerCard
              key={title}
              className="rounded-2xl border border-[#C9A45C]/35 bg-white p-6 shadow-sm hover:border-[#B38728]/70 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                  <Icon className="w-4 h-4" strokeWidth={1.7} />
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#1A1D24] leading-snug">
                  {title}
                </h3>
              </div>
              <p className="text-[13.5px] text-[#373D48] leading-relaxed">
                {description}
              </p>
            </StaggerCard>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
