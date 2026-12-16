"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type { ModalMode } from "@/components/Navbar";
import ActionModal from "@/components/ActionModal";
import FranchiseHero from "@/components/franchise/FranchiseHero";
import FranchiseApplicationSection from "@/components/franchise/FranchiseApplicationSection";
import FranchiseEcosystemSection from "@/components/franchise/FranchiseEcosystemSection";
import HomeNewsletterSection from "@/components/home/HomeNewsletterSection";
import AboutFooter from "@/components/about-us/AboutFooter";

export default function FranchisePage() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-hidden">
      <FranchiseHero onOpenModal={setModalMode} />
      <FranchiseApplicationSection />
      <FranchiseEcosystemSection />
      <HomeNewsletterSection />
      <AboutFooter onOpenModal={setModalMode} />
      <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </main>
    </MotionConfig>
  );
}
