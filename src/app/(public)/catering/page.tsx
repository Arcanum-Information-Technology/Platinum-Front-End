"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import CateringHero from "@/components/catering/CateringHero";
import CateringTrustSection from "@/components/catering/CateringTrustSection";
import CateringServicesSection from "@/components/catering/CateringServicesSection";
import CateringGovernmentShowcase from "@/components/catering/CateringGovernmentShowcase";
import CateringWhyChooseSection from "@/components/catering/CateringWhyChooseSection";
import CateringProcessSection from "@/components/catering/CateringProcessSection";
import CateringFaqSection from "@/components/catering/CateringFaqSection";
import CateringInquirySection from "@/components/catering/CateringInquirySection";
import HomeNewsletterSection from "@/components/home/HomeNewsletterSection";
import AboutFooter from "@/components/about-us/AboutFooter";
import { fetchFaqs, fetchPageBySlug } from "@/lib/api";
import {
  DEFAULT_CATERING_FULL_CONTENT,
  mergeCateringContent,
  type CateringFullContent,
} from "@/lib/cateringContent";
import {
  GOVERNMENT_EVENT_PHOTOS,
  type EventPhoto,
} from "@/data/cateringPhotos";
import type { CateringEventType } from "@/data/cateringServices";

export default function CateringPage() {
  const [content, setContent] = useState<CateringFullContent>(
    DEFAULT_CATERING_FULL_CONTENT
  );
  const [gallery, setGallery] = useState<EventPhoto[] | null>(null);
  const [selectedEventType, setSelectedEventType] =
    useState<CateringEventType>("Corporate Event");

  const [cateringFaqs, setCateringFaqs] = useState<
    Array<{ q: string; a: string }> | null
  >(null);

  useEffect(() => {
    fetchPageBySlug("/catering")
      .then((page) => {
        const sec = page?.sections as Partial<CateringFullContent> | undefined;
        setContent(mergeCateringContent(sec));
        setGallery(
          Array.isArray(sec?.gallery) ? sec.gallery : GOVERNMENT_EVENT_PHOTOS
        );
      })
      .catch(() => {
        setGallery(GOVERNMENT_EVENT_PHOTOS);
      });

    fetchFaqs(false)
      .then((faqs) => {
        const list = faqs
          .filter((f) => f.category.toUpperCase() === "CATERING" && f.isPublished)
          .sort((a, b) => a.sortOrder - b.sortOrder)
          .map((f) => ({ q: f.question, a: f.answer }));
        if (list.length > 0) {
          setCateringFaqs(list);
        }
      })
      .catch(() => { });
  }, []);

  const handleSelectEventType = (eventType: CateringEventType) => {
    setSelectedEventType(eventType);
    const target = document.getElementById("catering-inquiry");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-clip">
        <CateringHero
          eyebrow={content.banner.eyebrow}
          title={content.banner.sectionName}
          description={content.banner.description}
        />
        <CateringTrustSection content={content.trust} />
        <CateringServicesSection
          content={content.divisions}
          onSelectEventType={handleSelectEventType}
        />
        {gallery !== null && (
          <CateringGovernmentShowcase
            photos={gallery}
            content={content.showcase}
          />
        )}
        <CateringWhyChooseSection content={content.whyChoose} />
        <CateringProcessSection content={content.process} />
        <CateringFaqSection
          content={
            cateringFaqs
              ? { ...content.faq, items: cateringFaqs }
              : content.faq
          }
        />
        <CateringInquirySection
          content={content.inquiry}
          selectedEventType={selectedEventType}
        />
        <HomeNewsletterSection />
        <AboutFooter />
      </main>
    </MotionConfig>
  );
}
