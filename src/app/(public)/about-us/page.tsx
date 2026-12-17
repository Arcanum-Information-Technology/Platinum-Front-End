"use client";

import { useEffect, useState } from "react";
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
import { fetchPageBySlug } from "@/lib/api";
import {
  DEFAULT_ABOUT_CONTENT,
  mergeAboutContent,
  type AboutPageContent,
} from "@/lib/aboutContent";

export default function AboutUsPage() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [content, setContent] = useState<AboutPageContent>(
    DEFAULT_ABOUT_CONTENT
  );

  useEffect(() => {
    fetchPageBySlug("/about-us").then((page) => {
      if (page?.sections) {
        setContent(
          mergeAboutContent(page.sections as Partial<AboutPageContent>)
        );
      }
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-hidden">
        <AboutHero onOpenModal={setModalMode} content={content.hero} />
        <AboutPageBanner content={content.banner} />
        <AboutLeadershipHeritage content={content.leadershipHeritage} />
        <AboutStory content={content.story} />
        <AboutOperationalExcellence content={content.operationalExcellence} />
        <AboutTimeline content={content.timeline} />
        <VisionMissionApproach content={content.visionMission} />
        <AboutFoundersSection content={content.founders} />
        <AboutFooter onOpenModal={setModalMode} />
        <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </div>
    </MotionConfig>
  );
}
