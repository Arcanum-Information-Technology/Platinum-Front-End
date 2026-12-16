"use client";

import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin } from "lucide-react";
import type { ModalMode } from "@/components/Navbar";
import { FadeIn } from "@/components/home/MotionPrimitives";

import { DEFAULT_HOME_CONTENT, type HomePageContent } from "@/lib/homeContent";

interface HomeContactSectionProps {
  onOpenModal?: (mode: ModalMode) => void;
  content?: HomePageContent["contact"];
}

export default function HomeContactSection({
  onOpenModal,
  content = DEFAULT_HOME_CONTENT.contact,
}: HomeContactSectionProps) {
  return (
    <section
      id="contact-us"
      className="relative w-full bg-[#FAF6EE] py-16 sm:py-20 border-t border-[#C9A45C]/25"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="rounded-2xl border border-[#C9A45C]/45 bg-gradient-to-br from-white via-[#FAF6EE] to-[#EFE6D5] p-8 sm:p-12 shadow-[0_18px_45px_rgba(26,29,36,0.06)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3.5 mb-3">
              <span className="w-8 h-px bg-[#B38728]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8A631D]">
                {content.eyebrow}
              </span>
            </div>

            <h2 className="font-serif font-normal text-3xl sm:text-4xl tracking-tight mb-3">
              <span className="text-[#1A1D24]">{content.titleStart} </span>
              <span className="text-gold-dark">{content.titleHighlight}</span>
            </h2>

            <p className="text-sm text-[#4A4F5A] leading-relaxed mb-6">
              {content.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#2C313A]">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#9A6F21] shrink-0" />
                <span>Dubai, United Arab Emirates</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#9A6F21] shrink-0" />
                <span>info@platinumhospitality.ae</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#9A6F21] shrink-0" />
                <span>Sun – Thu, 9 AM – 6 PM</span>
              </div>
            </div>
          </div>

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_26px_rgba(228,186,100,0.3)] hover:brightness-105 transition-all shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
