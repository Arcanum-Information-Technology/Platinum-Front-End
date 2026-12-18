"use client";

import { useEffect, useState } from "react";
import { Award, CheckCircle2, ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { TestimonialItem } from "@/lib/adminTypes";
import { fetchTestimonials } from "@/lib/api";

const FALLBACK_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "Sophie Laurent",
    role: "Culinary Director & Guest",
    badge: "VERIFIED GUEST",
    location: "Dubai, UAE",
    quote:
      "Every detail — from the artisanal pastries at Shakespeare to the warm, attentive service — reflects true hospitality craftsmanship.",
    rating: 5,
    avatar: "/images/default-avatar.jpg",
    isPublished: true,
  },
  {
    id: 2,
    name: "Eveline Gagneux",
    role: "Hospitality Consultant",
    badge: "VERIFIED PARTNER",
    location: "Abu Dhabi, UAE",
    quote:
      "Platinum Hospitality Management brings remarkable operational discipline and brand consistency across every concept in their portfolio.",
    rating: 5,
    avatar: "/images/default-avatar.jpg",
    isPublished: true,
  },
  {
    id: 3,
    name: "Ahmed Al Mansoori",
    role: "Customer & Investment Partner",
    badge: "VERIFIED PARTNER",
    location: "United Arab Emirates",
    quote:
      "A highly professional team with deep industry knowledge. Platinum Hospitality Management delivers efficient systems, reliable execution, and sustainable growth across hospitality operations.",
    rating: 5,
    avatar: "/images/default-avatar.jpg",
    isPublished: true,
  },
];

export default function HomeTestimonialsSection() {
  const [items, setItems] = useState<TestimonialItem[]>(FALLBACK_TESTIMONIALS);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetchTestimonials(false).then((rows) => {
      if (rows.length > 0) {
        setItems(rows);
        setActiveIndex(0);
      }
    });
  }, []);

  const current = items[activeIndex] ?? items[0];
  if (!current) return null;

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  return (
    <section className="relative w-full bg-[#FAF6EE] text-[#1A1D24] py-20 sm:py-24 px-5 sm:px-8 border-t border-[#C9A45C]/25">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block rounded-full border border-[#C9A45C]/45 bg-[#FAF2E1] px-4 py-1 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#855D19] mb-4">
            Guest &amp; Partner Trust
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#1A1D24]">
            Our Clients Say
          </h2>
          <p className="mt-3 text-xs sm:text-sm italic text-[#5C6270]">
            Testimonials from discerning diners, investors, and long-term hospitality partners.
          </p>
        </div>

        <div className="rounded-2xl border border-[#C9A45C]/35 bg-white p-7 sm:p-10 shadow-[0_18px_45px_rgba(26,29,36,0.06)]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#EFEAE0]">
            <div className="flex items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/40 bg-[#FAF2E1] px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#855D19]">
                <Award className="h-3 w-3" />
                {current.badge}
              </span>
              <span className="text-[#5C6270]">• {current.location}</span>
            </div>
            <div className="flex items-center gap-1 text-[#C99A3D]">
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-[#C99A3D]" />
              ))}
            </div>
          </div>

          <blockquote className="py-8 font-serif italic text-lg sm:text-2xl leading-relaxed text-[#1A1D24]">
            “{current.quote}”
          </blockquote>

          <div className="flex items-center justify-between gap-4 pt-6 border-t border-[#EFEAE0]">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 shrink-0">
                <img
                  src={current.avatar || "/images/default-avatar.jpg"}
                  alt={current.name}
                  onError={(e) => {
                    e.currentTarget.src = "/images/default-avatar.jpg";
                  }}
                  className="h-full w-full rounded-full object-cover border border-[#C9A45C]/50 bg-[#FAF8F4]"
                />
                <CheckCircle2 className="absolute -bottom-0.5 -right-0.5 h-4 w-4 text-[#9C7024] bg-white rounded-full shadow-2xs" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1A1D24]">
                  {current.name}
                </p>
                <p className="text-xs text-[#5C6270]">{current.role}</p>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-[#9C7024]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "border-[#C99A3D] bg-[#FAF2E1] text-[#7A5312] font-semibold shadow-2xs"
                    : "border-[#E6DFD3] bg-white text-[#5C6270] hover:border-[#C99A3D]/50 hover:text-[#1A1D24]"
                }`}
              >
                <img
                  src={item.avatar || "/images/default-avatar.jpg"}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = "/images/default-avatar.jpg";
                  }}
                  className="h-5 w-5 rounded-full object-cover border border-[#E6DFD3]"
                />
                <span>{item.name}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="h-9 w-9 rounded-full border border-[#E6DFD3] bg-white flex items-center justify-center text-[#5C6270] hover:border-[#C99A3D] hover:text-[#855D19] cursor-pointer transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="h-9 w-9 rounded-full border border-[#E6DFD3] bg-white flex items-center justify-center text-[#5C6270] hover:border-[#C99A3D] hover:text-[#855D19] cursor-pointer transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
