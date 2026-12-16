"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";
import { DEFAULT_HOME_CONTENT, type HomePageContent } from "@/lib/homeContent";

export default function ConciergeBar({
  content = DEFAULT_HOME_CONTENT.booking,
}: {
  content?: HomePageContent["booking"];
}) {
  return (
    <FadeIn
      delay={0.12}
      className="mt-7 rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-7 shadow-sm"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-1">
            {content.conciergeEyebrow}
          </p>
          <h3 className="font-serif text-xl text-[#1A1D24]">
            {content.conciergeTitle}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-8">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8A631D]">
                Phone
              </p>
              <a
                href={`tel:${content.conciergePhone}`}
                className="text-xs sm:text-sm font-medium text-[#1A1D24] hover:text-[#8A631D] transition-colors"
              >
                {content.conciergePhone}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
              <Mail className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8A631D]">
                Email
              </p>
              <a
                href={`mailto:${content.conciergeEmail}`}
                className="text-xs sm:text-sm font-medium text-[#1A1D24] hover:text-[#8A631D] transition-colors"
              >
                {content.conciergeEmail}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
              <MapPin className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8A631D]">
                Region
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#1A1D24]">
                {content.conciergeRegion}
              </p>
            </div>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
