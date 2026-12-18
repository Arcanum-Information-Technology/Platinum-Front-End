"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import AboutFooter from "@/components/about-us/AboutFooter";
import HomeHero from "@/components/home/HomeHero";
import HomeCompanyOverview from "@/components/home/HomeCompanyOverview";
import HomeBrandsShowcase from "@/components/home/HomeBrandsShowcase";
import HomeCateringSection from "@/components/home/HomeCateringSection";
import HomeFranchiseSection from "@/components/home/HomeFranchiseSection";
import HomePlatinumStandard from "@/components/home/HomePlatinumStandard";
import HomePhilosophySection from "@/components/home/HomePhilosophySection";
import HomeTestimonialsSection from "@/components/home/HomeTestimonialsSection";
import HomeContactSection from "@/components/home/HomeContactSection";
import HomeBookingSection from "@/components/home/HomeBookingSection";
import HomeNewsletterSection from "@/components/home/HomeNewsletterSection";
import { fetchPageBySlug } from "@/lib/api";
import {
  DEFAULT_HOME_CONTENT,
  mergeHomeContent,
  type HomePageContent,
} from "@/lib/homeContent";

export default function HomeClient() {
  const [content, setContent] = useState<HomePageContent>(DEFAULT_HOME_CONTENT);

  useEffect(() => {
    fetchPageBySlug("/").then((page) => {
      if (page?.sections) {
        setContent(mergeHomeContent(page.sections as Partial<HomePageContent>));
      }
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-clip">
        <HomeHero content={content.hero} />
        <HomeCompanyOverview content={content.overview} />
        <HomeBrandsShowcase content={content.brandsShowcase} />
        <HomeCateringSection content={content.catering} />
        <HomeFranchiseSection content={content.franchise} />
        <HomePlatinumStandard content={content.platinumStandard} />
        <HomePhilosophySection content={content.philosophy} />
        <HomeTestimonialsSection />
        <HomeContactSection content={content.contact} />
        <HomeBookingSection content={content.booking} />
        <HomeNewsletterSection content={content.newsletter} />
        <AboutFooter />
      </main>
    </MotionConfig>
  );
}
