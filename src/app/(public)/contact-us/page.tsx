"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { ModalMode } from "@/components/Navbar";
import ActionModal from "@/components/ActionModal";
import ContactHero from "@/components/contact/ContactHero";
import ContactMainSection from "@/components/contact/ContactMainSection";
import HomeNewsletterSection from "@/components/home/HomeNewsletterSection";
import AboutFooter from "@/components/about-us/AboutFooter";
import { fetchPageBySlug } from "@/lib/api";
import {
  DEFAULT_CONTACT_PAGE_CONTENT,
  type ContactPageContent,
} from "@/lib/subpageContent";

export default function ContactUsPage() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [hero, setHero] = useState(DEFAULT_CONTACT_PAGE_CONTENT.hero);

  useEffect(() => {
    fetchPageBySlug("/contact-us").then((page) => {
      const sec = page?.sections as Partial<ContactPageContent> | undefined;
      if (sec?.hero) {
        setHero({ ...DEFAULT_CONTACT_PAGE_CONTENT.hero, ...sec.hero });
      }
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-hidden">
        <ContactHero onOpenModal={setModalMode} content={hero} />
        <ContactMainSection />
        <HomeNewsletterSection />
        <AboutFooter onOpenModal={setModalMode} />
        <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </main>
    </MotionConfig>
  );
}
