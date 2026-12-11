"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { FadeIn } from "@/components/home/MotionPrimitives";
import { scrollToPosition } from "@/components/SmoothScroll";

interface BrandShowcaseItem {
  name: string;
  shortLabel: string;
  category: string;
  photo: string;
  logo: string;
  href?: string;
  description: string;
}

const FEATURED_BRANDS: BrandShowcaseItem[] = [
  {
    name: "Shakespeare",
    shortLabel: "Shakespeare",
    category: "Victorian Cafe & Bistro",
    photo: "/images/brand-shakespeare.jpg",
    logo: "/images/brand-shakespeare-logo.jpg",
    href: "https://shakespeare.ae/",
    description:
      "A nostalgic, ornate culinary haven celebrating heritage tea rituals, artisanal pastries, and grand Victorian dining.",
  },
  {
    name: "Otantik Café & Restaurant",
    shortLabel: "Levantine & Grill",
    category: "Levantine & Grill",
    photo: "/images/brand-otantik.jpg",
    logo: "/images/brand-otantik-logo.jpg",
    href: "https://otantik.ae/",
    description:
      "Serving authentic Turkish-Mediterranean cuisine in a warm setting with charcoal-grilled flavors and mezze traditions.",
  },
  {
    name: "Chinese Connection",
    shortLabel: "Contemporary Asian",
    category: "Contemporary Asian",
    photo: "/images/brand-chinese.jpg",
    logo: "/images/brand-chinese-logo.jpg",
    href: "https://chineseconnection.ae/",
    description:
      "Redefining Chinese cuisine in the UAE since 2000 with bold wok-fired dishes and authentic culinary heritage.",
  },
  {
    name: "Gibran & Co",
    shortLabel: "Artisanal Lebanese",
    category: "Artisanal Lebanese",
    photo: "/images/brand-gibran.jpg",
    logo: "/images/brand-gibran-logo.jpg",
    href: "https://gibranandco.ae/",
    description:
      "A contemporary culinary house rooted in Lebanese traditions, fresh coastal ingredients, and refined table craft.",
  },
  {
    name: "Istanbul Tantouni",
    shortLabel: "Authentic Turkish",
    category: "Authentic Turkish",
    photo: "/images/brand-istanbul-food.jpg",
    logo: "/images/brand-istanbul-v2.jpg",
    href: "https://www.instagram.com/istanbul_tantouni?hvrq=Mmg4aTFhY29qM3Fr&utm_source=qr",
    description:
      "Experience the rich heritage of Turkish cooking — freshly seared tantouni wraps bursting with spiced flavor.",
  },
  {
    name: "Shawarma King",
    shortLabel: "Gourmet Street Craft",
    category: "Gourmet Street Craft",
    photo: "/images/brand-shawarma-food.jpg",
    logo: "/images/brand-shawarma.jpg",
    href: "https://www.instagram.com/shawarma_king_uae?lqvp=MWYwNXNuM2gxOWgyMg%3D%3D&utm_source=qr",
    description:
      "Preparing fresh, authentic shawarma crafted with marinated meats, house-made garlic sauces, and consistent quality.",
  },
  {
    name: "BOGO",
    shortLabel: "BOGO",
    category: "Signature Smash Burgers",
    photo: "/images/brand-bogo-food.jpg",
    logo: "/images/brand-bogo.jpg",
    href: "https://www.instagram.com/bogo_uae?knvt=MWc4dzFqbmEwNG45Mw%3D%3D&utm_source=qr",
    description:
      "An Abu Dhabi-born brand bringing everyday comfort favorites to the table — fresh, generous smash burgers paired with unbeatable buy-one-get-one value.",
  },
];

// Semi-circle dial geometry aligned to the glowing champagne-gold arc
const ARC_RADIUS = 1360;
const STEP_ANGLE_DEG = 6.5;
const ROTATE_FACTOR = 0.64;

interface SemiCircleCardProps {
  brand: BrandShowcaseItem;
  index: number;
  isActive: boolean;
  activeFloat: MotionValue<number>;
  onSelect: (idx: number) => void;
}

function SemiCircleCard({
  brand,
  index,
  isActive,
  activeFloat,
  onSelect,
}: SemiCircleCardProps) {
  const x = useTransform(activeFloat, (af) => {
    const thetaRad = ((index - af) * STEP_ANGLE_DEG * Math.PI) / 180;
    return ARC_RADIUS * Math.sin(thetaRad);
  });

  const y = useTransform(activeFloat, (af) => {
    const thetaRad = ((index - af) * STEP_ANGLE_DEG * Math.PI) / 180;
    return ARC_RADIUS * (1 - Math.cos(thetaRad));
  });

  const rotate = useTransform(
    activeFloat,
    (af) => (index - af) * STEP_ANGLE_DEG * ROTATE_FACTOR
  );

  const scale = useTransform(activeFloat, (af) => {
    const dist = Math.abs(index - af);
    return Math.max(0.84, 1.12 - dist * 0.075);
  });

  const opacity = useTransform(activeFloat, (af) => {
    const dist = Math.abs(index - af);
    if (dist > 2.75) {
      return Math.max(0, 1 - (dist - 2.75) * 0.9);
    }
    return Math.max(0.7, 1 - dist * 0.1);
  });

  const zIndex = useTransform(activeFloat, (af) =>
    Math.round(50 - Math.abs(index - af) * 10)
  );

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(index)}
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        zIndex,
      }}
      whileHover={{ scale: isActive ? 1.14 : 0.98 }}
      whileTap={{ scale: 0.96 }}
      className={`absolute top-2 left-1/2 -translate-x-1/2 w-[136px] lg:w-[148px] p-2 rounded-xl bg-[#FFF9F0] flex flex-col items-center text-center cursor-pointer will-change-transform transition-shadow duration-300 ${
        isActive
          ? "brand-card-active"
          : "brand-card border border-[#C99A3D]/20 hover:border-[#C99A3D]/55"
      }`}
    >
      <div className="relative w-full h-14 overflow-hidden rounded-lg bg-white">
        <Image
          src={isActive ? brand.logo : brand.photo}
          alt={brand.name}
          fill
          unoptimized
          className={
            isActive
              ? "object-contain p-1 mix-blend-multiply"
              : "object-cover"
          }
        />
      </div>

      <span
        className={`mt-1.5 leading-tight line-clamp-1 ${
          isActive
            ? "text-[11px] font-bold text-[#0C0C10] tracking-wide"
            : "font-serif text-[10.5px] font-medium text-[#2A2620]"
        }`}
      >
        {isActive ? brand.name : brand.shortLabel}
      </span>
    </motion.button>
  );
}

export default function HomeBrandsShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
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

  const activeBrand = FEATURED_BRANDS[activeIndex];

  return (
    <section
      id="our-brands"
      ref={sectionRef}
      className="relative w-full bg-[#FAF6EE] md:bg-transparent border-t border-[#C99A3D]/25 md:h-[420vh]"
    >
      <div className="md:sticky md:top-[68px] md:h-[calc(100vh-68px)] relative overflow-hidden flex flex-col justify-between py-10 md:py-5">
        {/* Uploaded Champagne Silk Background Image (Desktop only) */}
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
          {/* Soft cream veil for crisp dark typography contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFF9F0]/60 via-[#FFF9F0]/25 to-[#F8F0E3]/45" />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-10 my-auto">
          {/* Header Row */}
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <span className="inline-flex items-center gap-2.5 px-4 py-1 rounded-full border border-[#C99A3D]/40 bg-[#FFF9F0]/90 shadow-[0_2px_12px_rgba(156,112,36,0.08)] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9C7024] mb-2">
                <span className="w-3.5 h-px bg-[#C99A3D]" />
                Our Portfolio
                <span className="w-3.5 h-px bg-[#C99A3D]" />
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight tracking-tight text-[#0C0C10]">
                A Diverse Family of{" "}
                <span className="gold-text">Culinary Brands</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#5E584E] mt-1">
                From signature kitchens to beloved dining spots, explore our
                family of brands.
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

          {/* Centered Featured Dark Split Card */}
          <motion.div
            ref={cardRef}
            onTouchStart={(e) => {
              const t = e.touches[0];
              touchStartRef.current = { x: t.clientX, y: t.clientY };
            }}
            onTouchEnd={(e) => {
              const start = touchStartRef.current;
              touchStartRef.current = null;
              if (!start) return;
              const t = e.changedTouches[0];
              const dx = t.clientX - start.x;
              const dy = t.clientY - start.y;
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
                const nextIdx =
                  dx < 0
                    ? (activeIndex + 1) % total
                    : (activeIndex - 1 + total) % total;
                handleSelectBrand(nextIdx);
              }
            }}
            className="relative -mx-5 sm:mx-0 md:mx-auto md:max-w-[820px] rounded-none sm:rounded-2xl overflow-hidden bg-[#0C0C10] brand-card border-y sm:border border-[#C99A3D]/35 grid grid-cols-1 md:grid-cols-12 min-h-[245px] sm:min-h-[260px] touch-pan-y"
          >
            {/* Smoothed Scroll Progress Bar */}
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="hidden md:block absolute top-0 left-0 right-0 h-[2.5px] bg-gold-gradient origin-left z-30"
            />

            {/* Left Dark Info + Cross-fading Food Photography (Desktop) */}
            <div className="md:col-span-7 relative p-6 sm:p-7 flex flex-col justify-between text-[#FFF9F0] overflow-hidden">
              <div className="hidden md:block">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={activeBrand.photo}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-0"
                  >
                    <Image
                      src={activeBrand.photo}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover object-right opacity-90"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-[#0C0C10] via-[#0C0C10]/88 via-52% to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0C0C10]/80 via-transparent to-[#0C0C10]/40"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Top Meta Row */}
              <div className="relative z-10 flex items-center gap-2.5 mb-3">
                <span className="font-mono text-[11px] font-semibold text-[#E8C875] tracking-wider whitespace-nowrap">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <span className="px-2.5 py-0.5 rounded-full border border-[#C99A3D]/45 bg-[#0C0C10]/75 text-[9px] font-semibold tracking-[0.18em] uppercase text-[#F5DFA0] whitespace-nowrap">
                  Featured Brand
                </span>
              </div>

              {/* Brand Copy */}
              <div className="relative z-10 my-auto py-1 min-h-[115px] flex items-center">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={activeBrand.name}
                    initial={{ opacity: 0, y: direction * 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: direction * -12 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white leading-tight">
                      {activeBrand.name}
                    </h3>
                    <p className="font-serif text-base sm:text-lg text-[#E8C875] mt-0.5 mb-2">
                      {activeBrand.category}
                    </p>
                    <p className="text-[11.5px] sm:text-xs text-[#F8F0E3]/85 leading-relaxed max-w-[270px]">
                      {activeBrand.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Explore CTA */}
              <div className="relative z-10 pt-3">
                {activeBrand.href ? (
                  <a
                    href={activeBrand.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 group text-xs font-semibold text-[#FFF9F0] hover:text-[#F5DFA0] transition-colors"
                  >
                    <span className="w-7 h-7 rounded-full bg-gold-gradient text-[#0C0C10] flex items-center justify-center shadow-[0_0_16px_rgba(201,154,61,0.45)] group-hover:scale-105 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span>Explore Brand</span>
                  </a>
                ) : (
                  <Link
                    href="/brands"
                    className="inline-flex items-center gap-2.5 group text-xs font-semibold text-[#FFF9F0] hover:text-[#F5DFA0] transition-colors"
                  >
                    <span className="w-7 h-7 rounded-full bg-gold-gradient text-[#0C0C10] flex items-center justify-center shadow-[0_0_16px_rgba(201,154,61,0.45)] group-hover:scale-105 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span>Explore Brand</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Right Crisp Ivory/White Brand Logo Panel */}
            <div className="md:col-span-5 relative min-h-[175px] md:min-h-full bg-[#FFFDF9] flex items-center justify-center p-6 sm:p-8 overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div
                  key={activeBrand.logo}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-6 sm:inset-8"
                >
                  <Image
                    src={activeBrand.logo}
                    alt={`${activeBrand.name} logo`}
                    fill
                    unoptimized
                    className="object-contain mix-blend-multiply"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Revolving Scroll-Driven Semi-Circle Wheel (Desktop) */}
          <div className="hidden md:block relative w-full h-[185px] mt-5 overflow-visible">
            {/* Champagne-gold curved arc rail */}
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

          {/* Mobile Compact Selector Strip (Last card spans full width so there is no gap) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 md:hidden">
            {FEATURED_BRANDS.map((brand, idx) => {
              const isActive = idx === activeIndex;
              const isLastOdd = idx === total - 1;
              return (
                <motion.button
                  key={brand.name}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleSelectBrand(idx)}
                  className={`relative rounded-xl p-3 bg-[#FFF9F0] text-center transition-colors cursor-pointer flex flex-col items-center justify-center ${
                    isLastOdd ? "col-span-2 sm:col-span-2" : ""
                  } ${
                    isActive
                      ? "brand-card-active"
                      : "brand-card border border-[#C99A3D]/25 opacity-90"
                  }`}
                >
                  <div
                    className={`relative w-full h-11 mb-2 overflow-hidden rounded-md bg-white ${
                      isLastOdd ? "max-w-[160px]" : ""
                    }`}
                  >
                    <Image
                      src={isActive ? brand.logo : brand.photo}
                      alt={brand.name}
                      fill
                      unoptimized
                      className={
                        isActive
                          ? "object-contain p-0.5 mix-blend-multiply"
                          : "object-cover"
                      }
                    />
                  </div>
                  <span className="font-serif text-xs font-semibold text-[#0C0C10] line-clamp-1">
                    {brand.name}
                  </span>
                  <span className="text-[9.5px] text-[#6B717E] mt-0.5 line-clamp-1">
                    {brand.category}
                  </span>
                </motion.button>
              );
            })}
          </div>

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
                      idx === activeIndex ? "#C99A3D" : "rgba(201, 154, 61, 0.35)",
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
