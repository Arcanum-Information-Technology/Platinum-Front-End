"use client";

import { useState } from "react";
import Image from "next/image";
import { Building2, Expand, X } from "lucide-react";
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
  const [selected, setSelected] = useState<EventPhoto | null>(null);

  return (
    <section className="relative w-full bg-[#0B0D12] text-white py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden">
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

          <p className="text-sm sm:text-[15px] text-[#c7c9d1] leading-relaxed">
            Highlights from a recent large-scale reception catered by Platinum
            Hospitality for a UAE government entity — delivering protocol-ready
            service, artisanal buffet stations, and seamless execution.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {GOVERNMENT_EVENT_PHOTOS.map((photo) => (
            <StaggerCard
              key={photo.src}
              className="group rounded-2xl border border-[#d4af63]/30 bg-[#121620] overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.35)] hover:border-[#d4af63]/70 transition-all"
            >
              <button
                type="button"
                onClick={() => setSelected(photo)}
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
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl border border-[#d4af63]/45 bg-[#11151E] overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#0B0D12]/80 border border-[#d4af63]/45 text-[#f6f1e7] hover:text-[#e6cf9f] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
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
