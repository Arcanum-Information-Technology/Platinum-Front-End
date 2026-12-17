"use client";

import Image from "next/image";
import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";

const FOUNDERS = [
  {
    name: "Aroldo De Marco",
    role: "Founder & Chef",
    image: "/images/founder-aroldo.jpg",
    bio: "Visionary restaurateur and culinary master behind the foundation of Platinum Hospitality, orchestrating world-class dining standards across the UAE.",
  },
  {
    name: "Quetzalli Antonio",
    role: "Co-Founder & Chef",
    image: "/images/founder-quetzalli.jpg",
    bio: "Renowned culinary innovator and master patisserie artisan, steering concept innovation, recipe precision, and guest experience.",
  },
  {
    name: "Jovanni Scutari",
    role: "Head Chef",
    image: "/images/founder-jovanni.jpg",
    bio: "Leading executive kitchen operations, menu architecture, and culinary execution across all portfolio brand kitchens.",
  },
  {
    name: "Edda Rivera",
    role: "HR Manager",
    initials: "ER",
    bio: "Directing hospitality talent acquisition, cultural alignment, customer service excellence, and corporate human resources.",
  },
];

import { DEFAULT_ABOUT_CONTENT, type AboutPageContent } from "@/lib/aboutContent";

export default function AboutFoundersSection({
  content = DEFAULT_ABOUT_CONTENT.founders,
}: {
  content?: AboutPageContent["founders"];
}) {
  const members = FOUNDERS.map((base, idx) => ({
    ...base,
    name: content.members[idx]?.name ?? base.name,
    role: content.members[idx]?.role ?? base.role,
    bio: content.members[idx]?.bio ?? base.bio,
  }));
  return (
    <section className="relative w-full bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <FadeIn className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#C9A45C]/45 bg-white text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-5">
            {content.badge}
          </span>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-2">
            {content.title}
          </h2>

          <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#8A631D] mb-3">
            {content.subtitle}
          </p>

          <span
            aria-hidden="true"
            className="block w-14 h-px bg-gradient-to-r from-transparent via-[#B38728] to-transparent mx-auto"
          />
        </FadeIn>

        {/* 4 Founder Cards */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {members.map((person) => (
            <StaggerCard
              key={person.name}
              className="group aspect-square rounded-2xl overflow-hidden border border-[#C9A45C]/35 bg-white shadow-sm hover:border-[#B38728]/70 hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative flex-1 w-full overflow-hidden bg-[#0B0D12] flex items-center justify-center">
                {person.image ? (
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    unoptimized
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 text-center p-4">
                    <span className="w-14 h-14 rounded-full border border-[#d4af63]/55 bg-[#14161D] text-[#f5da93] font-serif text-lg font-semibold flex items-center justify-center">
                      {person.initials}
                    </span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#e6cf9f]/80">
                      {person.role}
                    </span>
                  </div>
                )}
              </div>

              <div className="px-4 py-3.5 text-center shrink-0 bg-white border-t border-[#F0E8D8]">
                <h3 className="font-serif text-base sm:text-lg text-[#1A1D24] leading-tight">
                  {person.name}
                </h3>
                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8A631D] mt-0.5 mb-1.5">
                  {person.role}
                </p>
                <p className="text-[11px] text-[#4A4F5A] leading-snug line-clamp-3">
                  {person.bio}
                </p>
              </div>
            </StaggerCard>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
