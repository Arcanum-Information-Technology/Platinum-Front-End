"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Building2, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";

interface EventPhoto {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

const GOVERNMENT_EVENT_PHOTOS: EventPhoto[] = [
  {
    src: "/images/catering/gov-event-1.jpg",
    alt: "Government entity catering buffet spread inside a glasshouse atrium",
    caption: "Full-Service Atrium Buffet & Beverage Station",
  },
  {
    src: "/images/catering/gov-event-2.jpg",
    alt: "VIP guests and families dining at a government entity reception",
    caption: "Curated Canapés, Desserts & Guest Hospitality",
  },
  {
    src: "/images/catering/gov-event-3.jpg",
    alt: "Warm-lit artisan bakery and fresh juice service counter",
    caption: "Artisanal Savories & Fresh Beverage Service",
  },
  {
    src: "/images/catering/gov-event-4.jpg",
    alt: "Tiered parfait glasses and gourmet sandwich platters",
    caption: "Tiered Patisserie & Gourmet Platter Presentation",
  },
  {
    src: "/images/catering/gov-event-5.jpg",
    alt: "Dignitaries and guests walking through the botanical venue",
    caption: "Protocol-Ready Service for Official Gatherings",
    objectPosition: "object-top",
  },
  {
    src: "/images/catering/gov-event-6.jpg",
    alt: "Guests enjoying the indoor botanical garden reception",
    caption: "Memorable Hospitality in Distinguished Venues",
    objectPosition: "object-top",
  },
];

export default function CateringGovernmentShowcase() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const selected =
    selectedIndex !== null ? GOVERNMENT_EVENT_PHOTOS[selectedIndex] : null;

  const showPrev = () =>
    setSelectedIndex((idx) =>
      idx === null
        ? null
        : (idx - 1 + GOVERNMENT_EVENT_PHOTOS.length) %
          GOVERNMENT_EVENT_PHOTOS.length
    );

  const showNext = () =>
    setSelectedIndex((idx) =>
      idx === null ? null : (idx + 1) % GOVERNMENT_EVENT_PHOTOS.length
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
        <FadeIn className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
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

        <p className="sm:hidden text-center text-[11px] tracking-[0.18em] uppercase text-[#e6cf9f]/80 mb-4">
          Swipe to explore &rarr;
        </p>

        <StaggerContainer className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-5 px-5 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {GOVERNMENT_EVENT_PHOTOS.map((photo, index) => (
            <StaggerCard
              key={photo.src}
              className="group shrink-0 w-[82vw] max-w-[330px] snap-center sm:w-auto sm:max-w-none rounded-2xl border border-[#d4af63]/30 bg-[#121620] overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.35)] hover:border-[#d4af63]/75 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(212,175,99,0.14)] transition-all duration-300"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="w-full text-left cursor-pointer focus:outline-none"
                aria-label={`View larger image: ${photo.caption}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090B10]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    unoptimized
                    className={`object-cover ${photo.objectPosition ?? "object-center"} group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#0B0D12]/70 border border-[#d4af63]/40 flex items-center justify-center text-[#e6cf9f] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="px-4 py-3.5 border-t border-[#d4af63]/15">
                  <p className="text-xs sm:text-[13px] font-medium text-[#f2eadb] leading-snug">
                    {photo.caption}
                  </p>
                </div>
              </button>
            </StaggerCard>
          ))}
        </StaggerContainer>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.caption}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartX.current;
              const endX = e.changedTouches[0]?.clientX ?? null;
              if (startX !== null && endX !== null) {
                const diff = startX - endX;
                if (diff > 40) showNext();
                else if (diff < -40) showPrev();
              }
              touchStartX.current = null;
            }}
            className="relative w-full max-w-4xl rounded-2xl border border-[#d4af63]/45 bg-[#11151E] overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#0B0D12]/80 border border-[#d4af63]/45 text-[#f6f1e7] hover:text-[#e6cf9f] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-[#0B0D12]/80 border border-[#d4af63]/45 text-[#f6f1e7] hover:text-[#e6cf9f] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-[#0B0D12]/80 border border-[#d4af63]/45 text-[#f6f1e7] hover:text-[#e6cf9f] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="relative w-full h-[65vh] sm:h-[75vh] bg-[#090B10]">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            <div className="px-5 py-3.5 border-t border-[#d4af63]/20 text-center">
              <p className="text-xs sm:text-sm text-[#e6cf9f] font-medium">
                {selected.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
