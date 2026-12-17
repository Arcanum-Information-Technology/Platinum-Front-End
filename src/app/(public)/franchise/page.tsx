"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { ModalMode } from "@/components/Navbar";
import ActionModal from "@/components/ActionModal";
import FranchiseHero from "@/components/franchise/FranchiseHero";
import FranchiseApplicationSection from "@/components/franchise/FranchiseApplicationSection";
import FranchiseEcosystemSection from "@/components/franchise/FranchiseEcosystemSection";
import HomeNewsletterSection from "@/components/home/HomeNewsletterSection";
import AboutFooter from "@/components/about-us/AboutFooter";
import { fetchPageBySlug } from "@/lib/api";
import {
  DEFAULT_FRANCHISE_PAGE_CONTENT,
  type FranchisePageContent,
} from "@/lib/subpageContent";

export default function FranchisePage() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [hero, setHero] = useState(DEFAULT_FRANCHISE_PAGE_CONTENT.hero);

  useEffect(() => {
    fetchPageBySlug("/franchise").then((page) => {
      const sec = page?.sections as Partial<FranchisePageContent> | undefined;
      if (sec?.hero) {
        setHero({ ...DEFAULT_FRANCHISE_PAGE_CONTENT.hero, ...sec.hero });
      }
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-hidden">
        <FranchiseHero onOpenModal={setModalMode} content={hero} />
        <FranchiseApplicationSection />
        <FranchiseEcosystemSection />
        <HomeNewsletterSection />
        <AboutFooter onOpenModal={setModalMode} />
        <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </main>
    </MotionConfig>
  );
}
