"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import CateringHero from "@/components/catering/CateringHero";
import CateringServicesSection from "@/components/catering/CateringServicesSection";
import CateringGovernmentShowcase from "@/components/catering/CateringGovernmentShowcase";
import CateringInquirySection from "@/components/catering/CateringInquirySection";
import HomeNewsletterSection from "@/components/home/HomeNewsletterSection";
import AboutFooter from "@/components/about-us/AboutFooter";
import { fetchPageBySlug } from "@/lib/api";
import {
  DEFAULT_CATERING_PAGE_CONTENT,
  type CateringPageContent,
} from "@/lib/subpageContent";

export default function CateringPage() {
  const [banner, setBanner] = useState(DEFAULT_CATERING_PAGE_CONTENT.banner);

  useEffect(() => {
    fetchPageBySlug("/catering").then((page) => {
      const sec = page?.sections as Partial<CateringPageContent> | undefined;
      if (sec?.banner) {
        setBanner({ ...DEFAULT_CATERING_PAGE_CONTENT.banner, ...sec.banner });
      }
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-clip">
        <CateringHero
          eyebrow={banner.eyebrow}
          title={banner.sectionName}
          description={banner.description}
        />
        <CateringServicesSection />
        <CateringGovernmentShowcase />
        <CateringInquirySection />
        <HomeNewsletterSection />
        <AboutFooter />
      </main>
    </MotionConfig>
  );
}
