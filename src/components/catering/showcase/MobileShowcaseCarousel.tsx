"use client";

import { useEffect, useRef } from "react";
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
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const carryRef = useRef(0);

  const pauseAutoScroll = () => {
    pausedRef.current = true;
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  };

  const scheduleResume = (delayMs = 1400) => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
      resumeTimerRef.current = null;
    }, delayMs);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;

      if (!pausedRef.current && el.scrollWidth > el.clientWidth) {
        carryRef.current += dt * 0.045;
        const px = Math.floor(carryRef.current);
        if (px >= 1) {
          carryRef.current -= px;
          el.scrollLeft += px;
          const half = el.scrollWidth / 2;
          if (el.scrollLeft >= half) {
            el.scrollLeft -= half;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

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
        onMouseEnter={pauseAutoScroll}
        onMouseLeave={() => scheduleResume(400)}
        onTouchStart={pauseAutoScroll}
        onTouchMove={pauseAutoScroll}
        onTouchEnd={() => scheduleResume(1400)}
        onTouchCancel={() => scheduleResume(1400)}
        className="flex overflow-x-auto scroll-auto overscroll-x-contain select-none touch-auto gap-4 pb-3 -mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-webkit-overflow-scrolling:touch]"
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
