"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FadeIn } from "@/components/home/MotionPrimitives";
import { scrollToPosition } from "@/components/SmoothScroll";
import { FEATURED_BRANDS } from "./brands-showcase/brandsData";
import FeaturedBrandCard from "./brands-showcase/FeaturedBrandCard";
import MobileBrandsStrip from "./brands-showcase/MobileBrandsStrip";
import SemiCircleCard from "./brands-showcase/SemiCircleCard";
import { DEFAULT_HOME_CONTENT, type HomePageContent } from "@/lib/homeContent";

export default function HomeBrandsShowcase({
  content = DEFAULT_HOME_CONTENT.brandsShowcase,
}: {
  content?: HomePageContent["brandsShowcase"];
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = FEATURED_BRANDS.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const rawWheelTarget = useTransform(
    scrollYProgress,
    [0.06, 0.94],
    [0, total - 1],
    { clamp: true }
  );

  const activeFloat = useSpring(rawWheelTarget, {
    stiffness: 150,
    damping: 26,
    mass: 0.75,
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(activeFloat, "change", (latest) => {
    if (typeof window === "undefined" || window.innerWidth < 768) return;
    const nearest = Math.min(total - 1, Math.max(0, Math.round(latest)));
    setActiveIndex((prev) => {
      if (prev === nearest) return prev;
      setDirection(nearest > prev ? 1 : -1);
      return nearest;
    });
  });

  const handleSelectBrand = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);

    if (typeof window === "undefined") return;
    if (window.innerWidth < 768) {
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;

    if (scrollable > 0) {
      const ratio = 0.06 + (idx / (total - 1)) * 0.88;
      scrollToPosition(sectionTop + ratio * scrollable);
    }
  };

  return (
    <section
      id="our-brands"
      ref={sectionRef}
      className="relative w-full bg-[#FAF6EE] md:bg-transparent border-t border-[#C99A3D]/25 md:h-[420vh]"
    >
      <div className="md:sticky md:top-[68px] md:h-[calc(100vh-68px)] relative overflow-hidden flex flex-col justify-between py-10 md:py-5">
        {/* Champagne Silk Background Image (Desktop only) */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 portfolio-bg"
        >
          <Image
            src="/images/portfolio-bg.png"
            alt=""
            fill
            unoptimized
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFF9F0]/60 via-[#FFF9F0]/25 to-[#F8F0E3]/45" />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-10 my-auto">
          {/* Header Row */}
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <span className="inline-flex items-center gap-2.5 px-4 py-1 rounded-full border border-[#C99A3D]/40 bg-[#FFF9F0]/90 shadow-[0_2px_12px_rgba(156,112,36,0.08)] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9C7024] mb-2">
                <span className="w-3.5 h-px bg-[#C99A3D]" />
                {content.badge}
                <span className="w-3.5 h-px bg-[#C99A3D]" />
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight tracking-tight text-[#0C0C10]">
                {content.titleStart}{" "}
                <span className="gold-text">{content.titleHighlight}</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#5E584E] mt-1">
                {content.subtitle}
              </p>
            </div>

            <Link
              href="/about-us"
              className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#2A2620] hover:text-[#9C7024] transition-colors shrink-0 group pb-1"
            >
              <span className="border-b border-[#C99A3D]/55 pb-0.5">
                Discover Our Story
              </span>
              <span className="w-7 h-7 rounded-full gold-arc bg-[#FFF9F0]/90 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3.5 h-3.5 text-[#9C7024]" />
              </span>
            </Link>
          </FadeIn>

          <FeaturedBrandCard
            cardRef={cardRef}
            activeBrand={FEATURED_BRANDS[activeIndex]}
            activeIndex={activeIndex}
            total={total}
            direction={direction}
            smoothProgress={smoothProgress}
            onSelectBrand={handleSelectBrand}
          />

          {/* Revolving Scroll-Driven Semi-Circle Wheel (Desktop) */}
          <div className="hidden md:block relative w-full h-[185px] mt-5 overflow-visible">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-11 left-1/2 -translate-x-1/2 w-[2720px] h-[2720px] arc"
            />

            {FEATURED_BRANDS.map((brand, idx) => (
              <SemiCircleCard
                key={brand.name}
                brand={brand}
                index={idx}
                isActive={idx === activeIndex}
                activeFloat={activeFloat}
                onSelect={handleSelectBrand}
              />
            ))}
          </div>

          <MobileBrandsStrip
            brands={FEATURED_BRANDS}
            activeIndex={activeIndex}
            onSelect={handleSelectBrand}
          />

          {/* Pagination Dots & Scroll Cue (Desktop) */}
          <div className="hidden md:flex flex-col items-center justify-center gap-2.5 mt-0">
            <div className="flex items-center gap-1.5">
              {FEATURED_BRANDS.map((brand, idx) => (
                <motion.button
                  key={brand.name}
                  type="button"
                  aria-label={`Select ${brand.name}`}
                  onClick={() => handleSelectBrand(idx)}
                  animate={{
                    width: idx === activeIndex ? 20 : 6,
                    backgroundColor:
                      idx === activeIndex
                        ? "#C99A3D"
                        : "rgba(201, 154, 61, 0.35)",
                  }}
                  transition={{ type: "spring", stiffness: 280, damping: 26 }}
                  className="h-1.5 rounded-full cursor-pointer"
                />
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3 w-full max-w-md justify-center">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C99A3D]/55" />
              <div className="flex flex-col items-center gap-1">
                <motion.span
                  animate={{ y: [0, 3, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-6 h-6 rounded-full gold-arc bg-[#FFF9F0]/90 flex items-center justify-center text-[#9C7024]"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </motion.span>
                <span className="text-[10px] tracking-[0.14em] text-[#5E584E]">
                  Scroll to explore
                </span>
              </div>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C99A3D]/55" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
