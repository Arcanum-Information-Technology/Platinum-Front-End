"use client";

import { MotionConfig } from "framer-motion";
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
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-clip">
        <HomeHero />
        <HomeCompanyOverview />
        <HomeBrandsShowcase />
        <HomeCateringSection />
        <HomeFranchiseSection />
        <HomePlatinumStandard />
        <HomePhilosophySection />
        <HomeContactSection />
        <HomeBookingSection />
        <HomeNewsletterSection />
        <AboutFooter />
      </main>
    </MotionConfig>
  );
}
