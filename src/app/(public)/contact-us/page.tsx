"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import ContactHero from "@/components/contact/ContactHero";
import ContactMainSection from "@/components/contact/ContactMainSection";
import HomeNewsletterSection from "@/components/home/HomeNewsletterSection";
import AboutFooter from "@/components/about-us/AboutFooter";
import { fetchPageBySlug } from "@/lib/api";
import {
  DEFAULT_CONTACT_PAGE_CONTENT,
  mergeContactContent,
  type ContactPageContent,
} from "@/lib/subpageContent";

export default function ContactUsPage() {
  const [content, setContent] = useState<ContactPageContent>(
    DEFAULT_CONTACT_PAGE_CONTENT
  );

  useEffect(() => {
    fetchPageBySlug("/contact-us").then((page) => {
      if (page?.sections) {
        setContent(
          mergeContactContent(page.sections as Partial<ContactPageContent>)
        );
      }
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-hidden">
        <ContactHero content={content.hero} />
        <ContactMainSection info={content.info} form={content.form} />
        <HomeNewsletterSection />
        <AboutFooter />
      </main>
    </MotionConfig>
  );
}
