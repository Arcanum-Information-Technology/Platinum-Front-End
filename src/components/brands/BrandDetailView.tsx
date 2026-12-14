"use client";

import { MotionConfig } from "framer-motion";
import AboutFooter from "@/components/about-us/AboutFooter";
import BrandHeroBanner from "@/components/brands/detail/BrandHeroBanner";
import BrandAboutSection from "@/components/brands/detail/BrandAboutSection";
import BrandConceptProfile from "@/components/brands/detail/BrandConceptProfile";
import BrandPillarsSection from "@/components/brands/detail/BrandPillarsSection";
import type { BrandItem } from "@/data/brands";

export default function BrandDetailView({ brand }: { brand: BrandItem }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] overflow-x-clip">
        <BrandHeroBanner name={brand.name} category={brand.category} />

        <BrandAboutSection brand={brand} />

        {brand.conceptProfile && (
          <BrandConceptProfile
            brandSlug={brand.slug}
            profile={brand.conceptProfile}
          />
        )}

        {brand.pillars && brand.pillars.length > 0 && (
          <BrandPillarsSection photo={brand.photo} pillars={brand.pillars} />
        )}

        <AboutFooter />
      </div>
    </MotionConfig>
  );
}
