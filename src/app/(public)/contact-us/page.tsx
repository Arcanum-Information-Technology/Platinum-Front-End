"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type { ModalMode } from "@/components/Navbar";
import ActionModal from "@/components/ActionModal";
import ContactHero from "@/components/contact/ContactHero";
import ContactMainSection from "@/components/contact/ContactMainSection";
import HomeNewsletterSection from "@/components/home/HomeNewsletterSection";
import AboutFooter from "@/components/about-us/AboutFooter";

export default function ContactUsPage() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-hidden">
      <ContactHero onOpenModal={setModalMode} />
      <ContactMainSection />
      <HomeNewsletterSection />
      <AboutFooter onOpenModal={setModalMode} />
      <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </main>
    </MotionConfig>
  );
}
