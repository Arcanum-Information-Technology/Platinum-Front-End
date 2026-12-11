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

      <VisionMissionApproach />

      <AboutFoundersSection />
      <AboutFooter onOpenModal={setModalMode} />
      <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </div>
    </MotionConfig>
  );
}
