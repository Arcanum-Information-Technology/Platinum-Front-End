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
import {
  GOVERNMENT_EVENT_PHOTOS,
  type EventPhoto,
} from "@/data/cateringPhotos";

export default function CateringPage() {
  const [banner, setBanner] = useState(DEFAULT_CATERING_PAGE_CONTENT.banner);
  const [gallery, setGallery] = useState<EventPhoto[] | null>(null);

  useEffect(() => {
    fetchPageBySlug("/catering")
      .then((page) => {
        const sec = page?.sections as Partial<CateringPageContent> | undefined;
        if (sec?.banner) {
          setBanner({ ...DEFAULT_CATERING_PAGE_CONTENT.banner, ...sec.banner });
        }
        setGallery(
          Array.isArray(sec?.gallery) ? sec.gallery : GOVERNMENT_EVENT_PHOTOS
        );
      })
      .catch(() => {
        setGallery(GOVERNMENT_EVENT_PHOTOS);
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
        {gallery !== null && <CateringGovernmentShowcase photos={gallery} />}
        <CateringInquirySection />
        <HomeNewsletterSection />
        <AboutFooter />
      </main>
    </MotionConfig>
  );
}
