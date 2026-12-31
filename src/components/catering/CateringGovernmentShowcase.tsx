"use client";

import { useState } from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";
import {
  GOVERNMENT_EVENT_PHOTOS,
  type EventPhoto,
} from "@/data/cateringPhotos";
import ShowcasePhotoCard from "./showcase/ShowcasePhotoCard";
import ShowcaseLightbox from "./showcase/ShowcaseLightbox";
import MobileShowcaseCarousel from "./showcase/MobileShowcaseCarousel";

export default function CateringGovernmentShowcase({
  photos = GOVERNMENT_EVENT_PHOTOS,
}: {
  photos?: EventPhoto[];
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const items = photos.length > 0 ? photos : GOVERNMENT_EVENT_PHOTOS;

  const indexed = items.map((photo, index) => ({
    photo,
    index,
  }));
  const columns = [0, 1, 2, 3].map((colIdx) => {
    const colItems = indexed.filter((_, i) => i % 4 === colIdx);
    const base = [...colItems];
    while (base.length < 4 && colItems.length > 0) {
      base.push(...colItems);
    }
    return [...base, ...base];
  });

  const selected = selectedIndex !== null ? items[selectedIndex] : null;

  const showPrev = () =>
    setSelectedIndex((idx) =>
      idx === null ? null : (idx - 1 + items.length) % items.length
    );

  const showNext = () =>
    setSelectedIndex((idx) =>
      idx === null ? null : (idx + 1) % items.length
    );

  return (
    <section className="relative w-full bg-[#0B0D12] text-white py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden">
      <Image
        src="/images/catering/gov-showcase-bg.jpg"
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D12]/80 via-[#0B0D12]/65 to-[#0B0D12]/90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,99,0.12),_transparent_65%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2.5 mb-3.5">
            <span className="w-8 h-px bg-[#d4af63]/75" />
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#e6cf9f]">
              <Building2 className="w-3.5 h-3.5 text-[#d4af63]" />
              Government Entity Showcase
            </span>
            <span className="w-8 h-px bg-[#d4af63]/75" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-[1.12] mb-4">
            <span className="text-[#f6f1e7]">Official &amp; Public Sector </span>
            <span className="text-gold-gradient">Catering in Action</span>
          </h2>

          <p className="text-sm sm:text-[15px] text-[#c7c9d1] leading-relaxed mb-5">
            Highlights from a recent large-scale reception catered by Platinum
            Hospitality for a UAE government entity — delivering protocol-ready
            service, artisanal buffet stations, and seamless execution.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium tracking-wide text-[#e6cf9f]/85">
            <span>Official Diplomatic Protocol</span>
            <span aria-hidden="true" className="text-[#d4af63]/60">&bull;</span>
            <span>Artisanal Buffet &amp; Live Stations</span>
            <span aria-hidden="true" className="text-[#d4af63]/60">&bull;</span>
            <span>Dedicated Banquet Team</span>
          </div>
        </FadeIn>

        <MobileShowcaseCarousel
          photos={items}
          onSelect={setSelectedIndex}
        />

        <div className="hidden sm:grid sm:grid-cols-4 gap-4 lg:gap-5 h-[540px] lg:h-[600px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
          {columns.map((col, colIdx) => (
            <div key={colIdx} className="overflow-hidden">
              <div
                className={`flex flex-col gap-4 lg:gap-5 hover:[animation-play-state:paused] ${colIdx % 2 === 1
                  ? "animate-marquee-down"
                  : "animate-marquee-up"
                  }`}
              >
                {col.map((entry, idx) => (
                  <ShowcasePhotoCard
                    key={`${colIdx}-${idx}-${entry.photo.src}`}
                    photo={entry.photo}
                    onClick={() => setSelectedIndex(entry.index)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <ShowcaseLightbox
          photo={selected}
          onClose={() => setSelectedIndex(null)}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </section>
  );
}
