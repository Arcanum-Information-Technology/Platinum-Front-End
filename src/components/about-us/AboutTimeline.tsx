"use client";

import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";

const MILESTONES = [
  {
    year: "1989",
    title: "Foundation of Hospitality Vision",
    description:
      "The roots of our hospitality journey began with a passion for culinary excellence and guest experience, laying the groundwork for future brand development.",
  },
  {
    year: "1998",
    title: "Expansion into Multi-Concept Dining",
    description:
      "We expanded operations by introducing diverse restaurant concepts, strengthening operational systems and brand positioning.",
  },
  {
    year: "2007",
    title: "Operational Excellence & Brand Recognition",
    description:
      "Our management frameworks matured, earning recognition for quality standards, operational consistency, and hospitality innovation.",
  },
  {
    year: "2017",
    title: "Portfolio Growth & Regional Expansion",
    description:
      "We scaled our brand portfolio, managing multiple hospitality ventures and expanding our presence across key markets.",
  },
];

import { DEFAULT_ABOUT_CONTENT, type AboutPageContent } from "@/lib/aboutContent";

export default function AboutTimeline({
  content = DEFAULT_ABOUT_CONTENT.timeline,
}: {
  content?: AboutPageContent["timeline"];
}) {
  return (
    <section className="relative w-full bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3.5 mb-3">
            <span className="w-8 h-px bg-[#B38728]" />
            <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8A631D]">
              {content.eyebrow}
            </span>
            <span className="w-8 h-px bg-[#B38728]" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight mb-3">
            <span className="text-[#1A1D24]">{content.titleStart} </span>
            <span className="text-gold-dark">{content.titleHighlight}</span>
          </h2>

          <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed">
            {content.subtitle}
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.milestones.map((item) => (
            <StaggerCard
              key={item.year}
              className="rounded-2xl border border-[#C9A45C]/35 bg-white p-6 shadow-sm hover:border-[#B38728]/70 transition-colors flex flex-col"
            >
              <div className="flex items-baseline justify-between gap-2 pb-4 mb-4 border-b border-[#EFE6D5]">
                <span className="font-serif text-3xl font-semibold text-gold-dark">
                  {item.year}
                </span>
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D]">
                  Chapter
                </span>
              </div>

              <h3 className="font-serif text-lg text-[#1A1D24] mb-2.5 leading-snug">
                {item.title}
              </h3>

              <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed">
                {item.description}
              </p>
            </StaggerCard>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
