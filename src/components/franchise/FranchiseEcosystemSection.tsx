"use client";

import Image from "next/image";
import { ChefHat, Compass, Megaphone, PackageCheck } from "lucide-react";
import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";

import {
  DEFAULT_FRANCHISE_PAGE_CONTENT,
  type FranchisePageContent,
} from "@/lib/subpageContent";

const ECOSYSTEM_ICONS = [Compass, PackageCheck, ChefHat, Megaphone];

export default function FranchiseEcosystemSection({
  content = DEFAULT_FRANCHISE_PAGE_CONTENT.ecosystem,
}: {
  content?: FranchisePageContent["ecosystem"];
}) {
  return (
    <section className="relative w-full overflow-hidden bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25">
      <Image
        src="/images/franchise-ecosystem-bg.jpg"
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FAF6EE]/35"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#C9A45C]/45 bg-white text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-4">
            {content.badge}
          </span>

          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8A631D] mb-2">
            {content.eyebrow}
          </p>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-4">
            {content.titleStart}{" "}
            <span className="text-gold-dark">{content.titleHighlight}</span>
          </h2>

          <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed">
            {content.description}
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.pillars.map((pillar, idx) => {
            const Icon = ECOSYSTEM_ICONS[idx % ECOSYSTEM_ICONS.length]!;
            return (
              <StaggerCard
                key={`${pillar.title}-${idx}`}
                className="rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-7 shadow-sm hover:border-[#B38728]/70 transition-colors flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] mb-5">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>

                <h3 className="font-serif text-lg sm:text-xl text-[#1A1D24] mb-2.5 leading-snug">
                  {pillar.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed">
                  {pillar.description}
                </p>
              </StaggerCard>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
