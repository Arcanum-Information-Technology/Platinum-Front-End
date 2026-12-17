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
  mergeFranchiseContent,
  type FranchisePageContent,
} from "@/lib/subpageContent";

export default function FranchisePage() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [content, setContent] = useState<FranchisePageContent>(
    DEFAULT_FRANCHISE_PAGE_CONTENT
  );

  useEffect(() => {
    fetchPageBySlug("/franchise").then((page) => {
      if (page?.sections) {
        setContent(
          mergeFranchiseContent(page.sections as Partial<FranchisePageContent>)
        );
      }
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-hidden">
        <FranchiseHero onOpenModal={setModalMode} content={content.hero} />
        <FranchiseApplicationSection content={content.application} />
        <FranchiseEcosystemSection content={content.ecosystem} />
        <HomeNewsletterSection />
        <AboutFooter onOpenModal={setModalMode} />
        <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </main>
    </MotionConfig>
  );
}
