"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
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
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);
  const [inView, setInView] = useState(true);
  const [colCount, setColCount] = useState(4);

  useEffect(() => {
    const updateCols = () => {
      if (window.innerWidth < 1024) setColCount(3);
      else setColCount(4);
    };
    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const items = photos;
  const columns = useMemo(() => {
    const indexed = items.map((photo, index) => ({ photo, index }));
    return Array.from({ length: colCount }, (_, colIdx) => {
      const colItems = indexed.filter((_, i) => i % colCount === colIdx);
      const base = [...colItems];
      while (base.length < 4 && colItems.length > 0) {
        base.push(...colItems);
      }
      return [...base, ...base];
    });
  }, [items, colCount]);

  if (items.length === 0) return null;

  const isGlobalPaused = !inView || selectedIndex !== null;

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
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0B0D12] text-[#F6F1E7] py-18 sm:py-24 border-t border-[#D4AF63]/25 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,99,0.09),_transparent_65%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="w-8 h-px bg-[#D4AF63]/75" />
            <span className="text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[#E6CF9F]">
              Signature Event Showcase
            </span>
            <span className="w-8 h-px bg-[#D4AF63]/75" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[44px] tracking-tight leading-[1.1] mb-4">
            Exceptional Moments.{" "}
            <span className="text-gold-gradient">Real Experiences.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#D6D0C4] leading-relaxed">
            Discover the culinary craftsmanship, thoughtful presentation and
            refined hospitality behind our catering experiences—featuring
            authentic moments from our UAE government entity reception.
          </p>
        </FadeIn>

        <MobileShowcaseCarousel
          photos={items}
          onSelect={setSelectedIndex}
        />

        <div className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5 h-[540px] lg:h-[610px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
          {columns.map((col, colIdx) => {
            const isColPaused = isGlobalPaused || hoveredCol === colIdx;
            return (
              <div
                key={colIdx}
                onMouseEnter={() => setHoveredCol(colIdx)}
                onMouseLeave={() => setHoveredCol(null)}
                onFocusCapture={() => setHoveredCol(colIdx)}
                onBlurCapture={() => setHoveredCol(null)}
                className="overflow-hidden"
              >
                <div
                  style={{
                    animationPlayState: isColPaused ? "paused" : "running",
                  }}
                  className={`flex flex-col gap-3 sm:gap-4 lg:gap-5 ${colIdx % 2 === 1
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
            );
          })}
        </div>

        <FadeIn delay={0.15} className="text-center mt-10 sm:mt-12">
          <a
            href="#catering-inquiry"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-[0.12em] uppercase shadow-[0_6px_24px_rgba(228,186,100,0.24)] hover:brightness-105 transition-all"
          >
            <span>Let&apos;s Create Your Next Exceptional Event</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0d121c] group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </FadeIn>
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
