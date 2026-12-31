"use client";

import { useEffect, useRef, useState } from "react";
import type { EventPhoto } from "@/data/cateringPhotos";
import ShowcasePhotoCard from "./ShowcasePhotoCard";

interface MobileShowcaseCarouselProps {
  photos: EventPhoto[];
  onSelect: (index: number) => void;
}

export default function MobileShowcaseCarousel({
  photos,
  onSelect,
}: MobileShowcaseCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || paused) return;

    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = now - last;
      last = now;
      if (el.scrollWidth > el.clientWidth) {
        el.scrollLeft += dt * 0.045;
        const half = el.scrollWidth / 2;
        if (el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  const doubled = [
    ...photos.map((photo, index) => ({ photo, index })),
    ...photos.map((photo, index) => ({ photo, index })),
  ];

  return (
    <div className="sm:hidden">
      <p className="text-center text-[11px] tracking-[0.18em] uppercase text-[#e6cf9f]/80 mb-4">
        Swipe or tap any photo &rarr;
      </p>
      <div
        ref={trackRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="flex overflow-x-auto gap-4 pb-3 -mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {doubled.map(({ photo, index }, idx) => (
          <div
            key={`${idx}-${photo.src}`}
            className="shrink-0 w-[82vw] max-w-[330px]"
          >
            <ShowcasePhotoCard photo={photo} onClick={() => onSelect(index)} />
          </div>
        ))}
      </div>
    </div>
  );
}
