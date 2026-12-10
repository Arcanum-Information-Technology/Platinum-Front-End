"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import Navbar, { type ModalMode } from "@/components/Navbar";
import ActionModal from "@/components/ActionModal";
import AboutFooter from "@/components/about-us/AboutFooter";
import { FadeIn } from "@/components/home/MotionPrimitives";

interface InProgressPageProps {
  sectionName: string;
  eyebrow: string;
  description: string;
}

export default function InProgressPage({
  sectionName,
  eyebrow,
  description,
}: InProgressPageProps) {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] flex flex-col justify-between overflow-x-hidden">
        {/* Top Navy Header */}
        <section className="relative w-full bg-[#0B0D12] text-white overflow-hidden">
          <Navbar onOpenModal={setModalMode} />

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
            <span className="text-[#e6cf9f]">{sectionName}</span>
          </div>

          <span className="inline-block px-4 py-1.5 rounded-full border border-[#d4af63]/45 bg-[#14161D]/75 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#e6cf9f] mb-5">
            {eyebrow}
          </span>

          <h1 className="font-serif font-normal text-4xl sm:text-5xl leading-[1.1] tracking-tight">
            <span className="text-[#f6f1e7]">{sectionName} </span>
            <span className="text-gold-gradient">In Progress</span>
          </h1>
        </motion.div>
      </section>

      {/* Ivory In-Progress Card */}
      <section className="flex-1 flex items-center justify-center px-5 sm:px-8 py-16 sm:py-24">
        <FadeIn className="max-w-xl w-full rounded-2xl border border-[#C9A45C]/40 bg-white p-8 sm:p-12 text-center shadow-[0_18px_45px_rgba(26,29,36,0.06)]">
          <div className="w-14 h-14 rounded-2xl bg-[#F5EFE2] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] mx-auto mb-6">
            <Clock className="w-6 h-6" strokeWidth={1.6} />
          </div>

          <span className="inline-block px-3.5 py-1 rounded-full border border-[#C9A45C]/45 bg-[#EFE6D5] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-4">
            Page In Progress
          </span>

          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#1A1D24] mb-3">
            Crafting This Experience
          </h2>

          <p className="text-sm text-[#4A4F5A] leading-relaxed mb-8">
            {description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#B38728]/55 bg-[#FAF6EE] text-xs font-semibold text-[#8A631D] hover:bg-[#EFE6D5] transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>

            <button
              type="button"
              onClick={() => setModalMode("enquire")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_22px_rgba(204,154,60,0.28)] hover:brightness-105 transition-all cursor-pointer"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
            </button>
          </div>
        </FadeIn>
      </section>

      <AboutFooter onOpenModal={setModalMode} />
      <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
      </main>
    </MotionConfig>
  );
}
