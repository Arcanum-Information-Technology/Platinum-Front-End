"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { FadeIn } from "@/components/home/MotionPrimitives";

interface BrandShowcaseItem {
  name: string;
  category: string;
  image: string;
  href?: string;
  isLogo?: boolean;
  meta: string;
  description: string;
}

const FEATURED_BRANDS: BrandShowcaseItem[] = [
  {
    name: "Shakespeare",
    category: "Victorian Cafe & Bistro",
    image: "/images/brand-shakespeare.jpg",
    href: "https://shakespeare.ae/",
    meta: "EST. 2001 · DUBAI & ABU DHABI",
    description:
      "A nostalgic, ornate culinary haven celebrating heritage tea rituals, artisanal pastries, and grand Victorian dining. Experience timeless hospitality crafted with premier ingredients.",
  },
  {
    name: "Otantik Café & Restaurant",
    category: "Levantine & Grill",
    image: "/images/brand-otantik.jpg",
    href: "https://otantik.ae/",
    meta: "TURKISH-MEDITERRANEAN · UAE",
    description:
      "Serving authentic Turkish-Mediterranean cuisine in a warm, inviting setting with rich charcoal-grilled flavors, mezze traditions, and relaxed Levantine hospitality.",
  },
  {
    name: "Chinese Connection",
    category: "Contemporary Asian",
    image: "/images/brand-chinese.jpg",
    href: "https://chineseconnection.ae/",
    meta: "EST. 2000 · PAN-ASIAN",
    description:
      "Redefining Chinese cuisine in the UAE since 2000, offering bold wok-fired dishes, authentic recipes, and a legacy of quality and culinary passion.",
  },
  {
    name: "Gibran & Co",
    category: "Artisanal Lebanese",
    image: "/images/brand-gibran.jpg",
    href: "https://gibranandco.ae/",
    meta: "CONTEMPORARY LEBANESE · UAE",
    description:
      "A contemporary culinary house rooted in Lebanese traditions where every dish honors generations of heritage, fresh coastal ingredients, and refined table craft.",
  },
  {
    name: "Istanbul Tantouni",
    category: "Authentic Turkish",
    image: "/images/brand-istanbul-v2.jpg",
    href: "https://www.instagram.com/istanbul_tantouni?hvrq=Mmg4aTFhY29qM3Fr&utm_source=qr",
    isLogo: true,
    meta: "TURKISH STREET CRAFT · UAE",
    description:
      "Experience the rich heritage of Turkish cooking — freshly seared tantouni wraps bursting with spiced flavor, crafted from time-honored recipes and served with heart.",
  },
  {
    name: "Shawarma King",
    category: "Gourmet Street Craft",
    image: "/images/brand-shawarma.jpg",
    href: "https://www.instagram.com/shawarma_king_uae?lqvp=MWYwNXNuM2gxOWgyMg%3D%3D&utm_source=qr",
    isLogo: true,
    meta: "DELIVERY-FOCUSED · UAE",
    description:
      "A delivery-focused brand preparing fresh, authentic shawarma crafted with marinated meats, house-made garlic sauces, and consistent quality across leading platforms.",
  },
  {
    name: "BOGO",
    category: "Signature Smash Burgers",
    image: "/images/brand-bogo.jpg",
    href: "https://www.instagram.com/bogo_uae?knvt=MWc4dzFqbmEwNG45Mw%3D%3D&utm_source=qr",
    isLogo: true,
    meta: "ABU DHABI-BORN · COMFORT FOOD",
    description:
      "An Abu Dhabi-born brand bringing everyday comfort favorites to the table — fresh, generous smash burgers paired with unbeatable buy-one-get-one value.",
  },
];

export default function HomeBrandsShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [swipeDir, setSwipeDir] = useState(1);

  const goToNext = () => {
    setSwipeDir(1);
    setActiveIndex((prev) => (prev + 1) % FEATURED_BRANDS.length);
  };

  const goToPrev = () => {
    setSwipeDir(-1);
    setActiveIndex(
      (prev) => (prev - 1 + FEATURED_BRANDS.length) % FEATURED_BRANDS.length
    );
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    const nextIdx = Math.min(
      FEATURED_BRANDS.length - 1,
      Math.max(0, Math.floor(latest * FEATURED_BRANDS.length))
    );
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const activeBrand = FEATURED_BRANDS[activeIndex];

  const handleSelectBrand = (idx: number) => {
    setActiveIndex(idx);
    const el = sectionRef.current;
    if (!el) return;
    if (window.innerWidth < 768) {
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetY =
        sectionTop + ((idx + 0.15) / FEATURED_BRANDS.length) * scrollable;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section
      id="our-brands"
      ref={sectionRef}
      className="relative w-full bg-[#F3ECE0] border-t border-[#C9A45C]/25 md:h-[520vh]"
    >
      <div className="md:sticky md:top-[68px] md:h-[calc(100vh-68px)] flex flex-col justify-center py-12 md:py-6">
        <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-10">
          {/* Header Row */}
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C9A45C]/45 bg-white text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-3">
                <span className="w-4 h-px bg-[#B38728]" />
                Our Portfolio
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl tracking-tight text-[#1A1D24]">
                A Diverse Family of{" "}
                <span className="text-gold-dark">Culinary Brands</span>
              </h2>
            </div>

            <Link
              href="/about-us"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#8A631D] hover:text-[#6E4D12] transition-colors shrink-0 border-b border-[#C9A45C]/50 pb-1"
            >
              <span>Discover Our Story</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#9A6F21]" />
            </Link>
          </FadeIn>

          {/* Featured Dark Split Card (Swipable Left / Right) */}
          <div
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
                if (dx < 0) goToNext();
                else goToPrev();
              }
            }}
            className="relative -mx-5 sm:mx-0 rounded-none sm:rounded-3xl overflow-hidden bg-[#0B0D12] shadow-[0_24px_60px_rgba(11,13,18,0.18)] grid grid-cols-1 lg:grid-cols-12 min-h-[340px] lg:min-h-[370px] touch-pan-y"
          >
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="hidden md:block absolute top-0 left-0 right-0 h-[3px] bg-gold-gradient origin-left z-30"
            />

            {/* Left Info Panel */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between gap-2 mb-6">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#E8C374] whitespace-nowrap">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(FEATURED_BRANDS.length).padStart(2, "0")}
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 rounded-full border border-[#d4af63]/35 bg-white/5 text-[9px] sm:text-[9.5px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#e6cf9f] whitespace-nowrap">
                    Featured Brand
                  </span>
                </div>

                {/* Mobile Prev / Next Tap Controls */}
                <div className="flex md:hidden items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous brand"
                    onClick={goToPrev}
                    className="w-8 h-8 rounded-full border border-[#d4af63]/40 bg-white/5 flex items-center justify-center text-[#E8C374] active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next brand"
                    onClick={goToNext}
                    className="w-8 h-8 rounded-full border border-[#d4af63]/40 bg-white/5 flex items-center justify-center text-[#E8C374] active:scale-95"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={activeBrand.name}
                  initial={{ opacity: 0, x: swipeDir * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: swipeDir * -24 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                    {activeBrand.name}
                  </h3>
                  <p className="font-serif text-xl sm:text-2xl text-[#E8C374] mt-0.5 mb-4">
                    {activeBrand.category}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed max-w-md mb-5">
                    {activeBrand.description}
                  </p>
                  <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-slate-400 mb-6">
                    {activeBrand.meta}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div>
                {activeBrand.href ? (
                  <a
                    href={activeBrand.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 group text-xs font-semibold text-white hover:text-[#F5DA93] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#A87E2A] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span>Explore Brand</span>
                  </a>
                ) : (
                  <Link
                    href="/brands"
                    className="inline-flex items-center gap-3 group text-xs font-semibold text-white hover:text-[#F5DA93] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#A87E2A] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span>Explore Brand</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Right Image Panel */}
            <div className="lg:col-span-6 relative min-h-[250px] lg:min-h-full overflow-hidden bg-white">
              <AnimatePresence initial={false}>
                <motion.div
                  key={activeBrand.image}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeBrand.image}
                    alt={activeBrand.name}
                    fill
                    unoptimized
                    className={
                      activeBrand.isLogo
                        ? "object-contain p-10 mix-blend-multiply"
                        : "object-cover object-center"
                    }
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom 7 Selector Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mt-5">
            {FEATURED_BRANDS.map((brand, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={brand.name}
                  type="button"
                  onClick={() => handleSelectBrand(idx)}
                  className={`rounded-xl p-3 bg-white border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${isActive
                      ? "border-[#B38728] ring-2 ring-[#D4AF63]/35 shadow-md -translate-y-1"
                      : "border-[#C9A45C]/25 opacity-80 hover:opacity-100 hover:border-[#C9A45C]/60"
                    }`}
                >
                  <div className="relative w-full h-11 mb-2 overflow-hidden rounded-md bg-white">
                    <Image
                      src={brand.image}
                      alt={brand.name}
                      fill
                      unoptimized
                      className={
                        brand.isLogo
                          ? "object-contain p-0.5 mix-blend-multiply"
                          : "object-cover rounded-md"
                      }
                    />
                  </div>
                  <span className="font-serif text-xs font-semibold text-[#1A1D24] leading-tight line-clamp-1">
                    {brand.name}
                  </span>
                  <span className="text-[9.5px] text-[#6B717E] mt-0.5 line-clamp-1">
                    {brand.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
