"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";

import { DEFAULT_HOME_CONTENT, type HomePageContent } from "@/lib/homeContent";

export default function HomeNewsletterSection({
  content = DEFAULT_HOME_CONTENT.newsletter,
}: {
  content?: HomePageContent["newsletter"];
}) {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <section
      id="newsletter"
      className="relative w-full bg-[#FAF6EE] py-14 sm:py-16 border-t border-[#C9A45C]/25"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="rounded-2xl border border-[#C9A45C]/40 bg-white px-6 py-8 sm:px-10 sm:py-10 shadow-[0_14px_40px_rgba(26,29,36,0.05)] flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          {/* Left: Badge, Heading & Subtitle */}
          <div className="max-w-lg">
            <span className="inline-block px-3.5 py-1 rounded-full border border-[#C9A45C]/45 bg-[#EFE6D5] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-4">
              {content.badge}
            </span>

            <h2 className="font-serif font-bold text-2xl sm:text-3xl tracking-tight text-[#1A1D24] mb-2">
              {content.title}
            </h2>

            <p className="text-xs sm:text-sm text-[#4A4F5A] leading-relaxed">
              {content.subtitle}
            </p>
          </div>

          {/* Right: Email Input & Subscribe Button */}
          <div className="w-full lg:w-auto lg:min-w-[420px]">
            {subscribed ? (
              <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl border border-[#C9A45C]/40 bg-[#FAF6EE] text-xs sm:text-sm font-medium text-[#1A1D24]">
                <CheckCircle2 className="w-4 h-4 text-[#9A6F21] shrink-0" />
                <span>Thank you for subscribing to Platinum Hospitality.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <input
                  required
                  type="email"
                  placeholder="Your Email Address"
                  aria-label="Your Email Address"
                  className="flex-1 rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-[0.14em] uppercase shadow-[0_4px_18px_rgba(204,154,60,0.28)] hover:brightness-105 transition-all cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
