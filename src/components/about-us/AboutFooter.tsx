"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ModalMode } from "@/components/Navbar";

interface AboutFooterProps {
  onOpenModal?: (mode: ModalMode) => void;
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Brands", href: "/brands" },
  { label: "Franchise Opportunities", href: "/franchise" },
  { label: "Contact Us", href: "/contact-us" },
];


const FOOTER_BRANDS = [
  {
    name: "Shakespeare Middle East",
    subtitle: "Café & Patisserie",
    href: "https://shakespeare.ae/",
  },
  {
    name: "Otantik Café & Restaurant",
    subtitle: "Middle Eastern & Shisha",
    href: "https://otantik.ae/",
  },
  {
    name: "Chinese Connection",
    subtitle: "Contemporary Pan-Asian",
    href: "https://chineseconnection.ae/",
  },

];

export default function AboutFooter({ onOpenModal }: AboutFooterProps) {
  return (
    <footer className="relative w-full bg-[#11151E] text-white border-t border-[#d4af63]/25">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.12 }}
        transition={{ duration: 1.65, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Logo, Description, Quote & Social Icons */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.png"
                alt="Platinum Hospitality"
                width={543}
                height={162}
                unoptimized
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="text-xs sm:text-[13px] text-slate-300/85 leading-relaxed max-w-sm">
              Platinum Hospitality Management is a UAE-based food and beverage
              management company dedicated to creating, operating, and elevating
              exceptional dining concepts.
            </p>

            <blockquote className="border-l-2 border-[#d4af63] pl-3.5 text-xs italic text-slate-300/85 leading-relaxed max-w-sm">
              &ldquo;Driving Growth Through Strategic Hospitality Management.
              Built on experience. Driven by performance.&rdquo;
            </blockquote>

            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: "Facebook", symbol: "f" },
                { label: "Instagram", symbol: "IG" },
                { label: "LinkedIn", symbol: "in" },
                { label: "X", symbol: "𝕏" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#contact-us"
                  aria-label={social.label}
                  className="w-8 h-8 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-[11px] font-semibold text-slate-200 hover:border-[#d4af63] hover:text-[#f5da93] transition-colors"
                >
                  {social.symbol}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base text-[#f6f1e7] pb-3 mb-4 border-b border-white/10">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-300/85">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[#f5da93] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Brands */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base text-[#f6f1e7] pb-3 mb-4 border-b border-white/10">
              Our Brands
            </h3>
            <ul className="space-y-3.5">
              {FOOTER_BRANDS.map((brand) => (
                <li key={brand.name}>
                  {brand.href ? (
                    <a
                      href={brand.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-xs sm:text-[13px] text-slate-200 hover:text-[#f5da93] transition-colors"
                    >
                      {brand.name}
                    </a>
                  ) : (
                    <Link
                      href="/#our-brands"
                      className="block text-xs sm:text-[13px] text-slate-200 hover:text-[#f5da93] transition-colors"
                    >
                      {brand.name}
                    </Link>
                  )}
                  <span className="block text-[11px] text-slate-400 mt-0.5">
                    {brand.subtitle}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Corporate Office */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base text-[#f6f1e7] pb-3 mb-4 border-b border-white/10">
              Corporate Office
            </h3>
            <div className="space-y-3 text-xs sm:text-[13px] text-slate-300/85 mb-5">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#d4af63] shrink-0" />
                <span>United Arab Emirates</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#d4af63] shrink-0" />
                <span>+971 4 360 8888</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal?.("enquire")}
                className="flex items-center gap-2.5 hover:text-[#f5da93] transition-colors cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-[#d4af63] shrink-0" />
                <span>info@platinumhospitality.ae</span>
              </button>
            </div>

            <Link
              href="/#reservations"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#d4af63]/55 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#e6cf9f] hover:bg-[#d4af63]/15 hover:border-[#f5da93] transition-all"
            >
              <Clock className="w-3.5 h-3.5 text-[#d4af63]" />
              <span>View Operating Hours</span>
            </Link>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>
            &copy; 2026 Platinum Hospitality Management. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about-us" className="hover:text-slate-200 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/about-us" className="hover:text-slate-200 transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
