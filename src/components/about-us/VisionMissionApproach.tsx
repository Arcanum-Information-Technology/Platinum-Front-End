"use client";

import { Eye, Leaf, Settings, Target } from "lucide-react";
import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";

export default function VisionMissionApproach() {
  return (
    <>
      {/* Centered Heading */}
      <FadeIn className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight mb-4">
          <span className="text-[#1A1D24]">Where Expertise </span>
          <span className="text-gold-dark">Meets Excellence.</span>
        </h2>
        <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed">
          We don&apos;t just support F&amp;B businesses — we refine, optimize{" "}
          <strong className="font-semibold text-[#1A1D24]">
            and elevate them.
          </strong>{" "}
          From high-quality culinary solutions to seamless management, we ensure
          consistency, efficiency and profitability at every step.
        </p>
      </FadeIn>

      {/* Vision & Mission Cards */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StaggerCard className="rounded-xl border border-[#C9A45C]/40 bg-white px-7 py-7 sm:px-8 sm:py-8 shadow-sm flex items-center gap-6 hover:border-[#B38728]/70 transition-colors">
          <div className="shrink-0 flex items-center justify-center">
            <Eye className="w-11 h-11 text-[#9A6F21]" strokeWidth={1.2} />
          </div>
          <span
            aria-hidden="true"
            className="w-px self-stretch bg-[#C9A45C]/30 shrink-0"
          />
          <div>
            <h3 className="font-serif text-xl sm:text-[22px] text-[#1A1D24] mb-2">
              Our Vision
            </h3>
            <p className="text-xs sm:text-[13.5px] text-[#4A4F5A] leading-relaxed">
              To be the gold standard in F&amp;B management, delivering
              world-class hospitality solutions that balance quality, efficiency
              and innovation.
            </p>
          </div>
        </StaggerCard>

        <StaggerCard className="rounded-xl border border-[#C9A45C]/40 bg-white px-7 py-7 sm:px-8 sm:py-8 shadow-sm flex items-center gap-6 hover:border-[#B38728]/70 transition-colors">
          <div className="shrink-0 flex items-center justify-center">
            <Target className="w-11 h-11 text-[#9A6F21]" strokeWidth={1.2} />
          </div>
          <span
            aria-hidden="true"
            className="w-px self-stretch bg-[#C9A45C]/30 shrink-0"
          />
          <div>
            <h3 className="font-serif text-xl sm:text-[22px] text-[#1A1D24] mb-2">
              Our Mission
            </h3>
            <p className="text-xs sm:text-[13.5px] text-[#4A4F5A] leading-relaxed">
              Deliver exceptional quality and operational expertise across
              restaurants, catering and event planning.
            </p>
          </div>
        </StaggerCard>
      </StaggerContainer>

      {/* Our Approach */}
      <div className="mt-16 sm:mt-20">
        <FadeIn className="flex items-center justify-center gap-5 mb-10">
          <span className="h-px flex-1 max-w-xs sm:max-w-sm bg-gradient-to-r from-transparent to-[#B38728]/45" />
          <h2 className="font-serif font-normal text-2xl sm:text-3xl text-[#1A1D24] shrink-0">
            Our Approach
          </h2>
          <span className="h-px flex-1 max-w-xs sm:max-w-sm bg-gradient-to-l from-transparent to-[#B38728]/45" />
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#C9A45C]/35">
          <StaggerCard className="px-6 py-6 md:py-2 text-center">
            <Leaf
              className="w-8 h-8 text-[#9A6F21] mx-auto mb-3.5"
              strokeWidth={1.25}
            />
            <h3 className="font-serif text-lg text-[#8A631D] mb-2.5">
              Sustainable Business Practices
            </h3>
            <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed max-w-xs mx-auto">
              We integrate eco-friendly strategies to optimize energy use and
              reduce waste across all operations.
            </p>
          </StaggerCard>

          <StaggerCard className="px-6 py-6 md:py-2 text-center">
            <Settings
              className="w-8 h-8 text-[#9A6F21] mx-auto mb-3.5"
              strokeWidth={1.25}
            />
            <h3 className="font-serif text-lg text-[#8A631D] mb-2.5">
              Resource Optimization
            </h3>
            <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed max-w-xs mx-auto">
              We leverage technology to minimize food waste, streamline supply
              chains and improve cost efficiency.
            </p>
          </StaggerCard>

          <StaggerCard className="px-6 py-6 md:py-2 text-center">
            <svg
              viewBox="0 0 28 24"
              fill="none"
              className="w-8 h-8 text-[#9A6F21] mx-auto mb-3.5"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="15"
                width="3.5"
                height="5.5"
                rx="0.6"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <rect
                x="10"
                y="12"
                width="3.5"
                height="8.5"
                rx="0.6"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <rect
                x="16"
                y="9"
                width="3.5"
                height="11.5"
                rx="0.6"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <path
                d="M4.5 11.5L11.5 7.5L16.5 8.5L23.5 3.5M23.5 3.5H19.5M23.5 3.5V7.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h3 className="font-serif text-lg text-[#8A631D] mb-2.5">
              Long-Term Growth Mindset
            </h3>
            <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed max-w-xs mx-auto">
              We build scalable, future-ready solutions that foster
              sustainability and profitability.
            </p>
          </StaggerCard>
        </StaggerContainer>
      </div>
    </>
  );
}
