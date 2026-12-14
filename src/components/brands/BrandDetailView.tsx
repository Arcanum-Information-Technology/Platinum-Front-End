"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type { ModalMode } from "@/components/Navbar";
import ActionModal from "@/components/ActionModal";
import AboutFooter from "@/components/about-us/AboutFooter";
import BrandHeroBanner from "@/components/brands/detail/BrandHeroBanner";
import BrandAboutSection from "@/components/brands/detail/BrandAboutSection";
import BrandConceptProfile from "@/components/brands/detail/BrandConceptProfile";
import BrandPillarsSection from "@/components/brands/detail/BrandPillarsSection";
import type { BrandItem } from "@/data/brands";

export default function BrandDetailView({ brand }: { brand: BrandItem }) {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-clip">
        <BrandHeroBanner
          name={brand.name}
          category={brand.category}
          onOpenModal={setModalMode}
        />

        <BrandAboutSection brand={brand} />

        {brand.conceptProfile && (
          <BrandConceptProfile
            profile={brand.conceptProfile}
            onBookTable={() => setModalMode("enquire")}
          />
        )}

        {brand.pillars && brand.pillars.length > 0 && (
          <BrandPillarsSection photo={brand.photo} pillars={brand.pillars} />
        )}

        <AboutFooter onOpenModal={setModalMode} />
        <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </div>
    </MotionConfig>
  );
}
