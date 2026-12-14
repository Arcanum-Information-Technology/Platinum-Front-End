"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navbar, { type ModalMode } from "@/components/Navbar";

interface BrandHeroBannerProps {
  name: string;
  category: string;
  onOpenModal: (mode: ModalMode) => void;
}

export default function BrandHeroBanner({
  name,
  category,
  onOpenModal,
}: BrandHeroBannerProps) {
  return (
    <section className="relative w-full bg-[#0C111B] text-white pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
      <Image
        src="/images/brands-hero-bg.jpg"
        alt=""
        fill
        priority
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,99,0.14),_transparent_65%)]"
      />
      <Navbar onOpenModal={onOpenModal} />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#e6cf9f] hover:text-[#f5da93] transition-colors mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Brands</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <span className="w-8 h-px bg-[#d4af63]/75" />
          <span className="text-[10.5px] font-medium tracking-[0.24em] uppercase text-[#e6cf9f]">
            {category}
          </span>
          <span className="w-8 h-px bg-[#d4af63]/75" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif font-normal text-4xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.1]"
        >
          <span className="text-[#f6f1e7]">About </span>
          <span className="text-gold-gradient">{name}</span>
        </motion.h1>
      </div>
    </section>
  );
}
