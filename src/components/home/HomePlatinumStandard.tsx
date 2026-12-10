"use client";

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

export default function HomePlatinumStandard() {
  return (
    <section
      id="platinum-standard"
      className="relative w-full bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <FadeIn className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#C9A45C]/45 bg-white text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-5">
            The Platinum Standard
          </span>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#1A1D24] mb-3">
            Why Platinum Hospitality
            <span className="block text-gold-dark">Management</span>
          </h2>

          <span
            aria-hidden="true"
            className="block w-14 h-px bg-gradient-to-r from-transparent via-[#B38728] to-transparent mx-auto mb-4"
          />

          <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed">
            A trusted partner delivering excellence across every aspect of
            hospitality management.
          </p>
        </FadeIn>

        {/* 4 Pillar Cards */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map(({ number, icon: Icon, title, description }) => (
            <StaggerCard
              key={number}
              className="rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-7 shadow-sm hover:border-[#B38728]/70 transition-colors flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-[#F5EFE2] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] mb-6">
                <Icon className="w-5 h-5" strokeWidth={1.5} />
              </div>

              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-2">
                {number}
              </span>

              <h3 className="font-serif text-xl text-[#1A1D24] mb-3 leading-snug">
                {title}
              </h3>

              <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed">
                {description}
              </p>
            </StaggerCard>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
