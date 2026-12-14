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
      {/* Flagship Destinations / All Brands Overview */}
      <section className="w-full bg-[#0B0C0E] py-16 sm:py-22 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          <FadeIn className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center justify-center rounded-full border border-[#D4AF63]/35 bg-[#151310] px-4 py-1 mb-4">
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#E8C374]">
                Flagship Destinations
              </span>
            </div>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-white mb-3">
              OUR BRANDS
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Discover our hospitality concepts across the region, each offering
              the same signature experience.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BRANDS_DATA.map((brand, idx) => (
              <StaggerCard
                key={brand.slug}
                className="group rounded-2xl border border-white/10 bg-[#121316] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)] hover:border-[#D4AF63]/45 transition-colors flex flex-col"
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
                    className="absolute inset-0 bg-gradient-to-t from-[#121316] via-[#121316]/35 to-black/20"
                  />

                  <span className="absolute top-3.5 left-3.5 w-8 h-8 rounded-full bg-[#D4AF63] text-[#111215] text-xs font-bold flex items-center justify-center shadow-md">
                    {idx + 1}.
                  </span>

                  <div className="absolute inset-x-4 bottom-3.5">
                    <p className="text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#E8C374] mb-0.5 line-clamp-1">
                      {brand.category}
                    </p>
                    <h3 className="font-serif text-xl sm:text-[21px] text-white leading-tight">
                      {brand.name}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed mb-5">
                    {brand.shortDescription}
                  </p>

                  <div className="pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-white/55 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF63] shrink-0" />
                      <span className="truncate">{brand.location}</span>
                    </span>

                    <Link
                      href={`/brands/${brand.slug}`}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E8C374] hover:text-[#F5DA93] transition-colors shrink-0"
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

      {/* Shared Vision Quote Section */}
      <section className="w-full bg-[#0B0C0E] py-16 sm:py-22 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <FadeIn>
            <div className="inline-flex items-center justify-center rounded-full border border-[#D4AF63]/35 bg-[#151310] px-4 py-1 mb-4">
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#E8C374]">
                Shared Vision
              </span>
            </div>

            <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-white mb-3.5">
              Crafting Enduring Dining Legacies
            </h2>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-2xl mx-auto mb-10 sm:mb-12">
              We believe hospitality goes beyond food. It&apos;s about
              consistency, experience, and long-term value — delivered through
              thoughtful management and refined execution.
            </p>

            <div className="rounded-2xl border border-[#D4AF63]/30 bg-[#141210] px-6 py-10 sm:px-12 sm:py-12 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="w-11 h-11 rounded-full bg-[#D4AF63] text-[#111215] flex items-center justify-center mx-auto mb-6 shadow-[0_0_24px_rgba(212,175,99,0.35)]">
                <Quote className="w-5 h-5 fill-current" />
              </div>

              <blockquote className="font-serif italic text-lg sm:text-2xl text-white/95 leading-relaxed max-w-2xl mx-auto mb-6">
                &ldquo;Great hospitality is built on consistency, strong
                systems, and a clear long-term vision. Our focus is on creating
                brands that perform sustainably while delivering memorable guest
                experiences.&rdquo;
              </blockquote>

              <div className="w-12 h-px bg-[#D4AF63]/55 mx-auto mb-3" />
              <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#D4AF63]">
                Platinum Hospitality Management
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Newsletter Banner */}
      <section className="w-full bg-[#0B0C0E] pb-16 sm:pb-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <FadeIn className="rounded-2xl border border-[#D4AF63]/30 bg-[#141210] px-6 py-8 sm:px-10 sm:py-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="inline-flex items-center justify-center rounded-full border border-[#D4AF63]/35 bg-[#1B1712] px-3.5 py-1 mb-3">
                <span className="text-[9.5px] font-semibold tracking-[0.2em] uppercase text-[#E8C374]">
                  Newsletter
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-[26px] text-white mb-1.5">
                Subscribe Our Newsletter
              </h3>
              <p className="text-xs sm:text-sm text-white/65">
                Stay informed with insights, updates, and hospitality industry
                news.
              </p>
            </div>

            {subscribed ? (
              <p className="text-xs sm:text-sm font-medium text-[#E8C374]">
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
                  className="w-full sm:w-64 rounded-lg border border-white/15 bg-[#0C0D10] px-4 py-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF63]/70"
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
