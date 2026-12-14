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

const PILLAR_ICONS: Record<BrandPillar["icon"], typeof Leaf> = {
  leaf: Leaf,
  settings: Settings,
  trending: TrendingUp,
  flame: Flame,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

export default function BrandDetailView({ brand }: { brand: BrandItem }) {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-hidden">
        {/* Top Hero Banner */}
        <section className="relative w-full bg-[#0C111B] text-white pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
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

        {/* Brand Experience & Pillars Dark Cards */}
        {brand.pillars && brand.pillars.length > 0 && (
          <section className="w-full bg-[#0B0C0E] py-16 sm:py-20 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {brand.pillars.map(
                  ({ number, title, description, icon, highlights }) => {
                    const Icon = PILLAR_ICONS[icon];
                    return (
                      <StaggerCard
                        key={number}
                        className="rounded-2xl border border-white/10 bg-[#121316] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)] hover:border-[#D4AF63]/45 transition-colors flex flex-col"
                      >
                        <div className="relative h-40 w-full overflow-hidden bg-[#0B0D12]">
                          <Image
                            src={brand.photo}
                            alt={title}
                            fill
                            unoptimized
                            className="object-cover opacity-85"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#121316] via-[#121316]/30 to-transparent"
                          />
                        </div>

                        <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2.5 mb-3">
                              <Icon
                                className="w-4 h-4 text-[#D4AF63] shrink-0"
                                strokeWidth={1.75}
                              />
                              <h3 className="font-serif text-lg sm:text-[19px] font-semibold text-white leading-snug">
                                {title}
                              </h3>
                            </div>

                            <p className="text-xs sm:text-[13.5px] text-white/70 leading-relaxed">
                              {description}
                            </p>
                          </div>

                          {highlights && highlights.length > 0 && (
                            <>
                              <div className="h-px w-full bg-white/10 my-5" />
                              <ul className="space-y-2">
                                {highlights.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-center gap-2.5 text-xs text-white/75"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF63] shrink-0" />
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
