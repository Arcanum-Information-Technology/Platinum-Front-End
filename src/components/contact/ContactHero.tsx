"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar, { type ModalMode } from "@/components/Navbar";
import {
  DEFAULT_CONTACT_PAGE_CONTENT,
  type ContactPageContent,
} from "@/lib/subpageContent";

interface ContactHeroProps {
  onOpenModal?: (mode: ModalMode) => void;
  content?: ContactPageContent["hero"];
}

export default function ContactHero({
  onOpenModal,
  content = DEFAULT_CONTACT_PAGE_CONTENT.hero,
}: ContactHeroProps) {
  return (
    <section className="relative w-full bg-[#0B0D12] text-white overflow-hidden">
      <Image
        src="/images/contact-hero-bg.jpg"
        alt=""
        fill
        priority
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-[70%_top] sm:object-center opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D12]/55 via-[#0B0D12]/35 to-[#0B0D12]/65"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 340"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
      >
        <path
          d="M-10 290 C 280 230, 540 250, 840 320"
          stroke="#D4AF63"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M1450 80 C 1220 150, 1080 230, 920 320"
          stroke="#D4AF63"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      </svg>

      <Navbar onOpenModal={onOpenModal} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-16 sm:pt-36 sm:pb-20 text-center"
      >
        <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.22em] uppercase mb-5">
          <Link
            href="/"
            className="text-slate-300 hover:text-[#f5da93] transition-colors"
          >
            Home
          </Link>
          <span aria-hidden="true" className="text-[#d4af63]">
            &bull;
          </span>
          <span className="text-[#e6cf9f]">Contact Us</span>
        </div>

        <div className="mb-5">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#d4af63]/45 bg-[#14161D]/75 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#e6cf9f]">
            {content.badge}
          </span>
        </div>

        <h1 className="font-serif font-normal text-4xl sm:text-5xl lg:text-[54px] leading-[1.1] tracking-tight mb-4">
          <span className="text-[#f6f1e7]">{content.titleStart} </span>
          <span className="text-gold-gradient">{content.titleHighlight}</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl mx-auto">
          {content.subtitle}
        </p>
      </motion.div>
    </section>
  );
}
