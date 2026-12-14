"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { SlideIn } from "@/components/home/MotionPrimitives";

const SOCIAL_LINKS = [
  { label: "Facebook", symbol: "f" },
  { label: "Instagram", symbol: "IG" },
  { label: "LinkedIn", symbol: "in" },
  { label: "X", symbol: "𝕏" },
];

export default function ContactInfoColumn() {
  return (
    <SlideIn direction="left" className="lg:col-span-5 space-y-7">
      <div>
        <span className="inline-block px-3.5 py-1 rounded-full border border-[#C9A45C]/45 bg-[#EFE6D5] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-4">
          Business &amp; Partnership Enquiries
        </span>

        <h2 className="font-serif font-bold text-3xl sm:text-4xl leading-[1.15] tracking-tight text-[#1A1D24] mb-4">
          Connect Directly With Our{" "}
          <span className="text-gold-dark">Corporate Team</span>
        </h2>

        <p className="text-sm text-[#4A4F5A] leading-relaxed">
          Connect with Platinum Hospitality Management for franchise
          opportunities, brand partnerships, and hospitality management
          solutions. Our team is ready to assist you with strategic guidance and
          collaboration discussions.
        </p>
      </div>

      <div className="space-y-4">
        <div className="rounded-xl border border-[#C9A45C]/35 bg-white p-4 shadow-sm flex items-center gap-4">
          <span className="w-10 h-10 rounded-lg bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
            <MapPin className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#8A631D]">
              Location
            </p>
            <p className="text-sm font-medium text-[#1A1D24] mt-0.5">
              United Arab Emirates
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#C9A45C]/35 bg-white p-4 shadow-sm flex items-center gap-4">
          <span className="w-10 h-10 rounded-lg bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
            <Phone className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#8A631D]">
              Phone
            </p>
            <a
              href="tel:02-555-6900"
              className="text-sm font-medium text-[#1A1D24] hover:text-[#8A631D] transition-colors mt-0.5 block"
            >
              02-555-6900
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-[#C9A45C]/35 bg-white p-4 shadow-sm flex items-center gap-4">
          <span className="w-10 h-10 rounded-lg bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
            <Mail className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#8A631D]">
              Email
            </p>
            <a
              href="mailto:info@platinumhospitality.ae"
              className="text-sm font-medium text-[#1A1D24] hover:text-[#8A631D] transition-colors mt-0.5 block"
            >
              info@platinumhospitality.ae
            </a>
          </div>
        </div>
      </div>

      <div>
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-3">
          Our Social Media
        </p>
        <div className="flex items-center gap-2.5">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.label}
              href="#contact-form"
              aria-label={social.label}
              className="w-9 h-9 rounded-full border border-[#C9A45C]/45 bg-white flex items-center justify-center text-xs font-semibold text-[#1A1D24] hover:border-[#9A6F21] hover:text-[#8A631D] transition-colors shadow-sm"
            >
              {social.symbol}
            </a>
          ))}
        </div>
      </div>
    </SlideIn>
  );
}
