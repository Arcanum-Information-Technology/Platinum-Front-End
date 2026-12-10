"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type { ModalMode } from "@/components/Navbar";
import ActionModal from "@/components/ActionModal";
import AboutFooter from "@/components/about-us/AboutFooter";
import HomeHero from "@/components/home/HomeHero";
import HomeCompanyOverview from "@/components/home/HomeCompanyOverview";
import HomeBrandsShowcase from "@/components/home/HomeBrandsShowcase";
import HomeCateringSection from "@/components/home/HomeCateringSection";
import HomeFranchiseSection from "@/components/home/HomeFranchiseSection";
import HomePlatinumStandard from "@/components/home/HomePlatinumStandard";
import HomePhilosophySection from "@/components/home/HomePhilosophySection";
import HomeContactSection from "@/components/home/HomeContactSection";
import HomeBookingSection from "@/components/home/HomeBookingSection";
import HomeNewsletterSection from "@/components/home/HomeNewsletterSection";

export default function Home() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-clip">
        <HomeHero onOpenModal={setModalMode} />
        <HomeCompanyOverview onOpenModal={setModalMode} />
        <HomeBrandsShowcase />
        <HomeCateringSection onOpenModal={setModalMode} />
        <HomeFranchiseSection onOpenModal={setModalMode} />
        <HomePlatinumStandard />
        <HomePhilosophySection />
        <HomeContactSection onOpenModal={setModalMode} />
        <HomeBookingSection />
        <HomeNewsletterSection />
        <AboutFooter onOpenModal={setModalMode} />
        <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </main>
    </MotionConfig>
  );
}
