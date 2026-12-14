"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Flame,
  Leaf,
  Settings,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Utensils,
} from "lucide-react";
import Navbar, { type ModalMode } from "@/components/Navbar";
import ActionModal from "@/components/ActionModal";
import AboutFooter from "@/components/about-us/AboutFooter";
import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";
import type { BrandItem, BrandPillar } from "@/data/brands";
import { li } from "framer-motion/client";

const PILLAR_ICONS: Record<BrandPillar["icon"], typeof Leaf> = {
  leaf: Leaf,
  settings: Settings,
  trending: TrendingUp,
  flame: Flame,
  sparkles: Sparkles,
  shield: ShieldCheck,
  utensils: Utensils,
};

export default function BrandDetailView({ brand }: { brand: BrandItem }) {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-clip">
        {/* Top Hero Banner */}
        <section className="relative w-full bg-[#0C111B] text-white pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
          <Image src='/images/brands-hero-bg.jpg' alt="" fill priority unoptimized aria-hidden='true' className="pointer-events-none object-cover oject-center opacity-70" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,99,0.14),_transparent_65%)]"
          />
          <Navbar onOpenModal={setModalMode} />

          <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
            <Link
              href="/brands"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#e6cf9f] hover:text-[#f5da93] transition-colors mb-5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Brands</span>
            </Link>

            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#d4af63]/75" />
              <span className="text-[10.5px] font-medium tracking-[0.24em] uppercase text-[#e6cf9f]">
                {brand.category}
              </span>
              <span className="w-8 h-px bg-[#d4af63]/75" />
            </div>

            <h1 className="font-serif font-normal text-4xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.1]">
              <span className="text-[#f6f1e7]">About </span>
              <span className="text-gold-gradient">{brand.name}</span>
            </h1>
          </div>
        </section>

        {/* Brand About Content */}
        <section className="relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              {/* Left: Framed Brand Image + Logo Badge */}
              <FadeIn className="lg:col-span-6 relative">
                <div className="relative rounded-2xl border-2 border-[#D4AF63]/45 bg-white p-2 shadow-[0_24px_65px_rgba(140,98,24,0.12)]">
                  <div className="relative aspect-[16/11] w-full rounded-xl overflow-hidden bg-[#0B0D12]">
                    <Image
                      src={brand.photo}
                      alt={brand.name}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-5 right-6 w-20 h-20 rounded-xl border border-[#D4AF63]/50 bg-white p-2 shadow-lg flex items-center justify-center">
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      width={72}
                      height={72}
                      unoptimized
                      className="object-contain"
                    />
                  </div>
                </div>
              </FadeIn>

              {/* Right: About Text */}
              <FadeIn className="lg:col-span-6">
                <div className="flex items-center gap-3 mb-3.5">
                  <span className="w-8 h-px bg-[#B38728]/75" />
                  <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#9A6F21]">
                    {brand.name} &bull; {brand.category}
                  </span>
                </div>

                <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-[1.12] mb-4">
                  <span className="text-[#1A1D24]">About </span>
                  <span className="text-gold-dark">{brand.name}</span>
                </h2>

                <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed mb-7">
                  {brand.description}
                </p>

                <a
                  href={brand.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_24px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all"
                >
                  <span>Visit {brand.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0d121c]" />
                </a>
              </FadeIn>
            </div>
          </div>
        </section>

        {brand.conceptProfile && (
          <section className="w-full bg-[#FAF6EE] py-14 sm:py-18 border-t border-[#C9A45C]/25">
            <div className="max-w-5xl  mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
              <div>
                <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#9A5F21] block mb-2.5">
                  {brand.conceptProfile.eyebrow ?? 'Concept profile'}
                </span>
                <h2 className="font-serif font-normal text-2xl sm:text-2xl sm:text-3xl lg:text-[36px] text-[#1A1D24]">
                  {brand.conceptProfile.heading}
                </h2>
                <div className="space-y-3  text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed">
                  {brand.conceptProfile.paragraphs.map((p, idx) => (
                    <p key={idx}>
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-8 shadow-sm">
                <h3 className="font-serif text-xl sm:text-2xl text-[#1A1D24] mb-2.5">
                  {brand.conceptProfile.governanceTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A4F5A] leading-relaxed mb-6">
                  {brand.conceptProfile.governanceBody}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                  {brand.conceptProfile.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5 text-xs sm:text-[13.5px] text-[#1A1D24] font-medium">
                      <span className="w-2 h-2 rounded-full bg-[#B38728] shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setModalMode("enquire")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_24px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all cursor-pointer"
                  >
                    <span>Book A Table</span>
                  </button>
                  <Link
                    href="/franchise"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C9A45C]/60 bg-[#FAF6EE] text-[#1A1D24] text-xs font-semibold tracking-wide hover:border-[#9A6F21] transition-all"
                  >
                    <span>Franchise Inquiry</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Brand Experience & Pillars Light Ivory Cards */}
        {brand.pillars && brand.pillars.length > 0 && (
          <section className="w-full bg-[#F5EFE2] py-16 sm:py-20 border-t border-[#C9A45C]/25">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {brand.pillars.map(
                  ({ number, title, description, icon, highlights }) => {
                    const Icon = PILLAR_ICONS[icon];
                    return (
                      <StaggerCard
                        key={number}
                        className="rounded-2xl border border-[#C9A45C]/35 bg-white overflow-hidden shadow-sm hover:border-[#B38728]/75 hover:shadow-md transition-all flex flex-col"
                      >
                        <div className="relative h-40 w-full overflow-hidden bg-[#0B0D12]">
                          <Image
                            src={brand.photo}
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
                  }
                )}
              </StaggerContainer>
            </div>
          </section>
        )}

        <AboutFooter onOpenModal={setModalMode} />
        <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </div>
    </MotionConfig>
  );
}
