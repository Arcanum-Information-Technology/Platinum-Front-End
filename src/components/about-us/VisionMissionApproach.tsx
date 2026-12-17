"use client";

import { Eye, Leaf, Settings, Target, TrendingUp } from "lucide-react";
import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";

const VISION_MISSION_ITEMS = [
  {
    eyebrow: "01 • VISION",
    title: "Our Vision",
    description:
      "To be the gold standard in F&B management, delivering world-class hospitality solutions that balance quality, efficiency and innovation.",
    Icon: Eye,
  },
  {
    eyebrow: "02 • MISSION",
    title: "Our Mission",
    description:
      "Deliver exceptional quality and operational expertise across restaurants, catering and event planning.",
    Icon: Target,
  },
];

const APPROACH_ITEMS = [
  {
    number: "01",
    title: "Sustainable Business Practices",
    description:
      "We integrate eco-friendly strategies to optimize energy use and reduce waste across all operations.",
    Icon: Leaf,
  },
  {
    number: "02",
    title: "Resource Optimization",
    description:
      "We leverage technology to minimize food waste, streamline supply chains and improve cost efficiency.",
    Icon: Settings,
  },
  {
    number: "03",
    title: "Long-Term Growth Mindset",
    description:
      "We build scalable, future-ready solutions that foster sustainability and profitability.",
    Icon: TrendingUp,
  },
];

import { DEFAULT_ABOUT_CONTENT, type AboutPageContent } from "@/lib/aboutContent";

export default function VisionMissionApproach({
  content = DEFAULT_ABOUT_CONTENT.visionMission,
}: {
  content?: AboutPageContent["visionMission"];
}) {
  const visionMissionItems = [
    {
      eyebrow: "01 • VISION",
      title: content.visionTitle,
      description: content.visionDescription,
      Icon: Eye,
    },
    {
      eyebrow: "02 • MISSION",
      title: content.missionTitle,
      description: content.missionDescription,
      Icon: Target,
    },
  ];
  return (
    <section className="relative w-full overflow-hidden border-t border-[#C9A45C]/30 bg-[#120F0B] py-16 sm:py-24 text-white">
      {/* Background Restaurant Interior Image */}
      <img
        src="/images/about-philosophy-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Warm Dark Atmospheric Overlay for Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E0B08]/75 via-[#14100C]/55 to-[#0E0B08]/85"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center justify-center rounded-full border border-[#D4AF63]/45 bg-[#1B1712]/65 backdrop-blur-md px-4 py-1.5 mb-5">
            <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#E8C374]">
              {content.badge}
            </span>
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[46px] tracking-tight leading-[1.12] mb-4">
            <span className="text-[#FAF6EE]">{content.titleStart} </span>
            <span className="text-gold-gradient">{content.titleHighlight}</span>
          </h2>

          <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed">
            {content.subtitle}
          </p>
        </FadeIn>

        {/* Vision & Mission Glass Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visionMissionItems.map(({ eyebrow, title, description, Icon }) => (
            <StaggerCard
              key={eyebrow}
              className="rounded-2xl border border-[#D4AF63]/35 bg-[#191510]/55 backdrop-blur-md px-6 py-7 sm:px-8 sm:py-8 shadow-[0_18px_50px_rgba(0,0,0,0.35)] flex items-center gap-5 sm:gap-6 hover:border-[#E8C374]/65 transition-colors"
            >
              <div className="w-15 h-15 sm:w-[68px] sm:h-[68px] rounded-full shrink-0 flex items-center justify-center bg-gradient-to-br from-[#F3D892] via-[#D4AF63] to-[#9B7224] shadow-[0_0_28px_rgba(212,175,99,0.45)] border border-[#F9E5A8]/60">
                <Icon className="w-7 h-7 text-white" strokeWidth={1.6} />
              </div>
              <div>
                <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#E8C374] mb-1">
                  {eyebrow}
                </p>
                <h3 className="font-serif text-xl sm:text-[23px] text-white mb-2">
                  {title}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-white/80 leading-relaxed">
                  {description}
                </p>
              </div>
            </StaggerCard>
          ))}
        </StaggerContainer>

        {/* Our Approach */}
        <div className="mt-14 sm:mt-18">
          <FadeIn className="flex items-center justify-center gap-5 mb-12">
            <span className="h-px flex-1 max-w-xs sm:max-w-sm bg-gradient-to-r from-transparent to-[#D4AF63]/55" />
            <h3 className="font-serif font-normal text-lg sm:text-xl tracking-[0.14em] uppercase text-[#FAF6EE] shrink-0">
              Our Approach
            </h3>
            <span className="h-px flex-1 max-w-xs sm:max-w-sm bg-gradient-to-l from-transparent to-[#D4AF63]/55" />
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 pt-4">
            {APPROACH_ITEMS.map(({ number, title, description, Icon }) => (
              <StaggerCard
                key={number}
                className="relative rounded-2xl border border-[#D4AF63]/35 bg-[#191510]/60 backdrop-blur-md px-6 pt-11 pb-7 text-center shadow-[0_18px_45px_rgba(0,0,0,0.35)] hover:border-[#E8C374]/65 transition-colors"
              >
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-[#1C1712]/90 border border-[#D4AF63]/65 shadow-[0_0_22px_rgba(212,175,99,0.3)] flex items-center justify-center">
                  <Icon
                    className="w-6 h-6 text-[#F3D892]"
                    strokeWidth={1.5}
                  />
                </div>

                <span className="absolute top-3.5 right-3.5 px-2 py-0.5 rounded bg-[#D4AF63]/85 text-[#14110D] text-[10px] font-bold tracking-wider">
                  {number}
                </span>

                <h4 className="font-serif text-lg sm:text-[19px] text-[#F5E1B0] mb-2.5">
                  {title}
                </h4>
                <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed max-w-xs mx-auto">
                  {description}
                </p>
              </StaggerCard>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
