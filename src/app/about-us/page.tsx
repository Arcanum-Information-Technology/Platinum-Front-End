"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type { ModalMode } from "@/components/Navbar";
import ActionModal from "@/components/ActionModal";
import AboutHero from "@/components/about-us/AboutHero";
import AboutPageBanner from "@/components/about-us/AboutPageBanner";
import AboutStory from "@/components/about-us/AboutStory";
import AboutLeadershipHeritage from "@/components/about-us/AboutLeadershipHeritage";
import AboutOperationalExcellence from "@/components/about-us/AboutOperationalExcellence";
import AboutTimeline from "@/components/about-us/AboutTimeline";
import VisionMissionApproach from "@/components/about-us/VisionMissionApproach";
import AboutFoundersSection from "@/components/about-us/AboutFoundersSection";
import AboutFooter from "@/components/about-us/AboutFooter";

export default function AboutUsPage() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-hidden">
      <AboutHero onOpenModal={setModalMode} />
      <AboutPageBanner />
      <AboutLeadershipHeritage />
      <AboutStory />
      <AboutOperationalExcellence onOpenModal={setModalMode} />
      <AboutTimeline />

      <section className="relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden">
        {/* Delicate sweeping gold arcs in top corners */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 w-full h-72 opacity-70"
        >
          <defs>
            <linearGradient
              id="arcLeft"
              x1="0"
              y1="160"
              x2="280"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#D4AF63" stopOpacity="0" />
              <stop offset="100%" stopColor="#E8C374" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient
              id="arcRight"
              x1="1440"
              y1="160"
              x2="1160"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#D4AF63" stopOpacity="0" />
              <stop offset="100%" stopColor="#E8C374" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <path
            d="M0 160 C 90 95, 185 45, 295 0"
            stroke="url(#arcLeft)"
            strokeWidth="1"
          />
          <path
            d="M1440 160 C 1350 95, 1255 45, 1145 0"
            stroke="url(#arcRight)"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          <VisionMissionApproach />
        </div>
      </section>

      <AboutFoundersSection />
      <AboutFooter onOpenModal={setModalMode} />
      <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </div>
    </MotionConfig>
  );
}
