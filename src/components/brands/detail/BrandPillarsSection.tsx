"use client";

import Image from "next/image";
import {
  Flame,
  Leaf,
  Settings,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Utensils,
} from "lucide-react";
import {
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";
import type { BrandPillar } from "@/data/brands";

const PILLAR_ICONS: Record<BrandPillar["icon"], typeof Leaf> = {
  leaf: Leaf,
  settings: Settings,
  trending: TrendingUp,
  flame: Flame,
  sparkles: Sparkles,
  shield: ShieldCheck,
  utensils: Utensils,
};

interface BrandPillarsSectionProps {
  photo: string;
  pillars: BrandPillar[];
}

export default function BrandPillarsSection({
  photo,
  pillars,
}: BrandPillarsSectionProps) {
  return (
    <section className="w-full bg-[#F5EFE2] py-16 sm:py-20 border-t border-[#C9A45C]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map(({ number, title, description, icon, highlights }) => {
            const Icon = PILLAR_ICONS[icon];
            return (
              <StaggerCard
                key={number}
                className="rounded-2xl border border-[#C9A45C]/35 bg-white overflow-hidden shadow-sm hover:border-[#B38728]/75 hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative h-40 w-full overflow-hidden bg-[#0B0D12]">
                  <Image
                    src={photo}
                    alt={title}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-3">
                      <Icon
                        className="w-4 h-4 text-[#9A6F21] shrink-0"
                        strokeWidth={1.75}
                      />
                      <h3 className="font-serif text-lg sm:text-[19px] font-semibold text-[#1A1D24] leading-snug">
                        {title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-[13.5px] text-[#4A4F5A] leading-relaxed">
                      {description}
                    </p>
                  </div>

                  {highlights && highlights.length > 0 && (
                    <>
                      <div className="h-px w-full bg-[#F0E8D8] my-5" />
                      <ul className="space-y-2">
                        {highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-xs text-[#4A4F5A]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B38728] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </StaggerCard>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
