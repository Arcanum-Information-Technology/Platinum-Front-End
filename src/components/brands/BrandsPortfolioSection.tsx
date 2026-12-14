"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MapPin, Quote } from "lucide-react";
import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";
import { BRANDS_DATA } from "@/data/brands";

export default function BrandsPortfolioSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      {/* All Brands Overview Grid (Warm Ivory) */}
      <section className="w-full bg-[#FAF6EE] py-14 sm:py-20 border-t border-[#C9A45C]/25">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BRANDS_DATA.map((brand, idx) => (
              <StaggerCard
                key={brand.slug}
                className="group rounded-2xl border border-[#C9A45C]/35 bg-white overflow-hidden shadow-sm hover:border-[#B38728]/75 hover:shadow-md transition-all flex flex-col"
              >
                {/* Top Photo with Number Badge + Overlaid Category & Title */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0D12]">
                  <Image
                    src={brand.photo}
                    alt={brand.name}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10"
                  />

                  <span className="absolute top-3.5 left-3.5 w-8 h-8 rounded-full bg-[#D4AF63] text-[#111215] text-xs font-bold flex items-center justify-center shadow-md">
                    {idx + 1}.
                  </span>

                  <div className="absolute inset-x-4 bottom-3.5">
                    <p className="text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#F3D892] mb-0.5 line-clamp-1">
                      {brand.category}
                    </p>
                    <h3 className="font-serif text-xl sm:text-[21px] text-white leading-tight">
                      {brand.name}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
                  <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed mb-5">
                    {brand.shortDescription}
                  </p>

                  <div className="pt-3.5 border-t border-[#F0E8D8] flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6B717E] truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#9A6F21] shrink-0" />
                      <span className="truncate">{brand.location}</span>
                    </span>

                    <Link
                      href={`/brands/${brand.slug}`}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8A631D] hover:text-[#6E4D12] transition-colors shrink-0"
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </StaggerCard>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Shared Vision Quote Section (Richer Cream-Ivory) */}
      <section className="w-full bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <FadeIn>
            <div className="inline-flex items-center justify-center rounded-full border border-[#C9A45C]/45 bg-[#FFFDF9] px-4 py-1 mb-4 shadow-xs">
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#9A6F21]">
                Shared Vision
              </span>
            </div>

            <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-3.5">
              Crafting Enduring Dining Legacies
            </h2>

            <p className="text-xs sm:text-sm text-[#4A4F5A] leading-relaxed max-w-2xl mx-auto mb-10 sm:mb-12">
              We believe hospitality goes beyond food. It&apos;s about
              consistency, experience, and long-term value — delivered through
              thoughtful management and refined execution.
            </p>

            <div className="rounded-2xl border border-[#C9A45C]/40 bg-[#FFFDF9] px-6 py-10 sm:px-12 sm:py-12 shadow-[0_20px_55px_rgba(140,98,24,0.08)]">
              <div className="w-11 h-11 rounded-full bg-[#D4AF63] text-[#111215] flex items-center justify-center mx-auto mb-6 shadow-[0_6px_20px_rgba(212,175,99,0.35)]">
                <Quote className="w-5 h-5 fill-current" />
              </div>

              <blockquote className="font-serif italic text-lg sm:text-2xl text-[#1A1D24] leading-relaxed max-w-2xl mx-auto mb-6">
                &ldquo;Great hospitality is built on consistency, strong
                systems, and a clear long-term vision. Our focus is on creating
                brands that perform sustainably while delivering memorable guest
                experiences.&rdquo;
              </blockquote>

              <div className="w-12 h-px bg-[#C9A45C]/60 mx-auto mb-3" />
              <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#9A6F21]">
                Platinum Hospitality Management
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Newsletter Banner (Soft Ivory) */}
      <section className="w-full bg-[#FAF6EE] py-16 sm:py-20 border-t border-[#C9A45C]/25">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <FadeIn className="rounded-2xl border border-[#C9A45C]/40 bg-[#FFFDF9] px-6 py-8 sm:px-10 sm:py-9 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="inline-flex items-center justify-center rounded-full border border-[#C9A45C]/45 bg-[#FAF6EE] px-3.5 py-1 mb-3">
                <span className="text-[9.5px] font-semibold tracking-[0.2em] uppercase text-[#9A6F21]">
                  Newsletter
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-[26px] text-[#1A1D24] mb-1.5">
                Subscribe Our Newsletter
              </h3>
              <p className="text-xs sm:text-sm text-[#4A4F5A]">
                Stay informed with insights, updates, and hospitality industry
                news.
              </p>
            </div>

            {subscribed ? (
              <p className="text-xs sm:text-sm font-medium text-[#8A631D]">
                Thank you for subscribing to Platinum Hospitality updates.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="w-full sm:w-64 rounded-lg border border-[#C9A45C]/40 bg-[#FAF6EE] px-4 py-3 text-xs text-[#1A1D24] placeholder:text-[#6B717E] focus:outline-none focus:border-[#9A6F21]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-gold-gradient text-[#0d121c] text-[11px] font-bold tracking-[0.16em] uppercase shadow-[0_6px_22px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </section>
    </>
  );
}
