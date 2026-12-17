"use client";

import { useEffect, useState } from "react";
import InProgressPage from "@/components/InProgressPage";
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
    <InProgressPage
      sectionName={banner.sectionName}
      eyebrow={banner.eyebrow}
      description={banner.description}
    />
  );
}
