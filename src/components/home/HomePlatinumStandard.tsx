"use client";

import Image from "next/image";
import { Award, Gauge, ShieldCheck, TrendingUp } from "lucide-react";
import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";

const PILLARS = [
  {
    number: "Pillar 01",
    icon: Gauge,
    title: "Operational Excellence",
    description:
      "Streamlined systems that ensure consistency, efficiency, and quality.",
  },
  {
    number: "Pillar 02",
    icon: ShieldCheck,
    title: "Brand-Centric Approach",
    description:
      "Every concept retains its unique identity while benefiting from strong management.",
  },
  {
    number: "Pillar 03",
    icon: Award,
    title: "Proven Industry Expertise",
    description:
      "Decades of experience managing successful F&B brands across diverse hospitality segments.",
  },
  {
    number: "Pillar 04",
    icon: TrendingUp,
    title: "Scalable Growth Models",
    description:
      "Built for long-term expansion, high asset performance, and sustainable profitability.",
  },
];

import { DEFAULT_HOME_CONTENT, type HomePageContent } from "@/lib/homeContent";

export default function HomePlatinumStandard({
  content = DEFAULT_HOME_CONTENT.platinumStandard,
}: {
  content?: HomePageContent["platinumStandard"];
}) {
  return (
    <section
      id="platinum-standard"
      className="relative w-full overflow-hidden bg-[#0B0D12] py-16 sm:py-22 text-white border-t border-[#D4AF63]/25"
    >
      <Image
        src="/images/platinum-standard-bg.jpg"
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D12]/80 via-[#0B0D12]/55 to-[#0B0D12]/85"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <FadeIn className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#D4AF63]/45 bg-[#14161D]/75 backdrop-blur-md text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8C374] mb-5">
            {content.badge}
          </span>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#FAF6EE] mb-3">
            {content.titleLine1}
            <span className="block text-gold-gradient">{content.titleLine2}</span>
          </h2>

          <span
            aria-hidden="true"
            className="block w-14 h-px bg-gradient-to-r from-transparent via-[#D4AF63] to-transparent mx-auto mb-4"
          />

          <p className="text-sm sm:text-[15px] text-slate-300/90 leading-relaxed">
            {content.subtitle}
          </p>
        </FadeIn>

        {/* 4 Pillar Cards */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map(({ number, icon: Icon, title, description }) => (
            <StaggerCard
              key={number}
              className="rounded-2xl border border-[#D4AF63]/30 bg-[#12141A]/80 backdrop-blur-md p-6 sm:p-7 shadow-[0_18px_45px_rgba(0,0,0,0.4)] hover:border-[#E8C374]/65 transition-colors flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-[#1A1D24] border border-[#D4AF63]/40 flex items-center justify-center text-[#E8C374] mb-6">
                <Icon className="w-5 h-5" strokeWidth={1.5} />
              </div>

              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8C374] mb-2">
                {number}
              </span>

              <h3 className="font-serif text-xl text-white mb-3 leading-snug">
                {title}
              </h3>

              <p className="text-xs sm:text-[13px] text-slate-300/85 leading-relaxed">
                {description}
              </p>
            </StaggerCard>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
