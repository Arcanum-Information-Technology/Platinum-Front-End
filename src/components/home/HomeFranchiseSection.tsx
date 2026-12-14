"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  LayoutGrid,
  TrendingUp,
  Truck,
} from "lucide-react";
import type { ModalMode } from "@/components/Navbar";
import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";

interface HomeFranchiseSectionProps {
  onOpenModal: (mode: ModalMode) => void;
}

const FRANCHISE_ECOSYSTEM = [
  {
    icon: LayoutGrid,
    title: "Turnkey Architecture & Design",
    description:
      "Complete layout engineering, luxury interior design schematics, and equipment procurement tailored to your venue footprint.",
  },
  {
    icon: Truck,
    title: "Centralized Supply Chain",
    description:
      "Direct access to verified international food suppliers, standardized ingredient bulk-pricing, and specialized packaging.",
  },
  {
    icon: Award,
    title: "Master Chef & Service Training",
    description:
      "Comprehensive front-of-house hospitality training, back-of-house culinary SOPs, and ongoing head chef certifications.",
  },
  {
    icon: TrendingUp,
    title: "Omnichannel Marketing & CRM",
    description:
      "Regional brand campaigns, localized digital advertising, social media playbooks, and loyalty program integration.",
  },
];

export default function HomeFranchiseSection({
  onOpenModal,
}: HomeFranchiseSectionProps) {
  return (
    <section
      id="franchise"
      className="relative w-full bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden"
    >
      <Image
        src="/images/home-franchise-bg.jpg"
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FAF6EE]/25"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#C9A45C]/45 bg-white text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-4">
            Partnership Ecosystem
          </span>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-2">
            Your Franchise Journey{" "}
            <span className="text-gold-dark">Starts Here</span>
          </h2>

          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8A631D] mb-3">
            Comprehensive Support. Proven Systems.
          </p>

          <span
            aria-hidden="true"
            className="block w-14 h-px bg-gradient-to-r from-transparent via-[#B38728] to-transparent mx-auto mb-4"
          />

          <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed">
            Platinum Hospitality Management provides end-to-end franchise
            support — from concept setup and operational training to marketing
            strategy and long-term business growth.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {FRANCHISE_ECOSYSTEM.map(({ icon: Icon, title, description }) => (
            <StaggerCard
              key={title}
              className="rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-7 shadow-sm hover:border-[#B38728]/70 transition-colors flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] mb-5">
                <Icon className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg sm:text-xl text-[#1A1D24] mb-2.5 leading-snug">
                {title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed">
                {description}
              </p>
            </StaggerCard>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.15} className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onOpenModal("enquire")}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_24px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all cursor-pointer"
          >
            <span>Franchise &amp; Management Enquiry</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
          </button>

          <Link
            href="/franchise"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#B38728]/55 bg-white text-xs font-semibold text-[#8A631D] hover:border-[#8A631D] hover:bg-[#FAF6EE] transition-all"
          >
            <span>Explore Franchise Program</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#9A6F21]" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
