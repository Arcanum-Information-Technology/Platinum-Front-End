"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/home/MotionPrimitives";
import type { BrandItem } from "@/data/brands";

interface BrandConceptProfileProps {
  brandSlug: string;
  profile: NonNullable<BrandItem["conceptProfile"]>;
}

export default function BrandConceptProfile({
  brandSlug,
  profile,
}: BrandConceptProfileProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#FAF6EE] py-14 sm:py-18 border-t border-[#C9A45C]/25">
      <Image
        src="/images/brand-concept-bg.jpg"
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FAF6EE]/45"
      />
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
        <FadeIn>
          <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#9A5F21] block mb-2.5">
            {profile.eyebrow ?? "Concept profile"}
          </span>
          <h2 className="font-serif font-normal text-2xl sm:text-3xl lg:text-[36px] text-[#1A1D24] mb-4">
            {profile.heading}
          </h2>
          <div className="space-y-3 text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed">
            {profile.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </FadeIn>

        <FadeIn
          delay={0.28}
          className="rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-8 shadow-sm"
        >
          <h3 className="font-serif text-xl sm:text-2xl text-[#1A1D24] mb-2.5">
            {profile.governanceTitle}
          </h3>
          <p className="text-xs sm:text-sm text-[#4A4F5A] leading-relaxed mb-6">
            {profile.governanceBody}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
            {profile.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2.5 text-xs sm:text-[13.5px] text-[#1A1D24] font-medium"
              >
                <span className="w-2 h-2 rounded-full bg-[#B38728] shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3.5">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                href={`/?venue=${brandSlug}#reservations`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_24px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all"
              >
                <span>Book A Table</span>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/franchise"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C9A45C]/60 bg-[#FAF6EE] text-[#1A1D24] text-xs font-semibold tracking-wide hover:border-[#9A6F21] transition-all"
              >
                <span>Franchise Inquiry</span>
              </Link>
            </motion.div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
