"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";

export type ModalMode = "enquire" | "catering" | null;

interface NavbarProps {
  onOpenModal: (mode: ModalMode) => void;
  variant?: "dark" | "light";
}

export const PORTFOLIO_BRANDS = [
  "Shakespeare",
  "Otantik Café & Restaurant",
  "Chinese Connection",
  "Gibran & Co",
  "Istanbul Tantouni",
  "Shawarma King",
  "BOGO",
];

export const BRAND_ABOUT_ANCHORS: Record<string, string> = {
  Shakespeare: "/brands/shakespeare",
  "Otantik Café & Restaurant": "/brands/otantik",
  "Chinese Connection": "/brands/chinese-connection",
  "Gibran & Co": "/brands/gibran",
  "Istanbul Tantouni": "/brands/istanbul-tantouni",
  "Shawarma King": "/brands/shawarma-king",
  BOGO: "/brands/bogo",
};

export const BRAND_EXTERNAL_LINKS: Record<string, string> = {
  Shakespeare: "https://shakespeare.ae/",
  "Otantik Café & Restaurant": "https://otantik.ae/",
  "Chinese Connection": "https://chineseconnection.ae/",
  "Gibran & Co": "https://gibranandco.ae/",
  "Istanbul Tantouni":
    "https://www.instagram.com/istanbul_tantouni?hvrq=Mmg4aTFhY29qM3Fr&utm_source=qr",
  "Shawarma King":
    "https://www.instagram.com/shawarma_king_uae?lqvp=MWYwNXNuM2gxOWgyMg%3D%3D&utm_source=qr",
  BOGO: "https://www.instagram.com/bogo_uae?knvt=MWc4dzFqbmEwNG45Mw%3D%3D&utm_source=qr",
};

export default function Navbar({ onOpenModal, variant = "dark" }: NavbarProps) {
  const isLight = variant === "light";
  const pathname = usePathname();
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Brands", href: "/brands" },
    { label: "Catering", href: "/catering" },
    { label: "Franchise", href: "/franchise" },
    { label: "Contact Us", href: "/contact-us" },
  ];

  const isNavActive = (label: string, href: string) => {
    if (label === "Home") return pathname === "/";
    if (label === "About Us") return pathname === "/about-us";
    if (label === "Brands")
      return pathname === "/brands" || pathname.startsWith("/brands/");
    if (label === "Catering") return pathname === "/catering";
    if (label === "Franchise") return pathname === "/franchise";
    if (label === "Contact Us") return pathname === "/contact-us";
    return pathname === href;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${isLight
          ? scrolled
            ? "bg-[#FAF6EE]/92 backdrop-blur-xl border-b border-[#C9A45C]/25 shadow-sm"
            : "bg-[#FAF6EE]/80 backdrop-blur-md border-b border-[#C9A45C]/15"
          : scrolled
            ? "liquid-glass-nav"
            : "bg-transparent"
        }`}
    >
      <div
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? "py-3" : "pt-5 pb-3"
          }`}
      >
        {/* Left: Bilingual Logo + Vertical Divider */}
        <div className="flex items-center gap-6 shrink-0">
          <Link href="/" className="flex items-center group">
            <Image
              src="/images/logo.png"
              alt="Platinum Hospitality"
              width={543}
              height={162}
              priority
              unoptimized
              className="h-11 sm:h-12 w-auto object-contain drop-shadow-[0_0_10px_rgba(232,195,118,0.28)] transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          <span
            aria-hidden="true"
            className={`hidden lg:inline-block h-7 w-px ${isLight ? "bg-[#1A1D24]/15" : "bg-white/20"
              }`}
          />
        </div>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8 text-[13.5px] font-normal">
          {navItems.map(({ label, href }) => {
            const isActive = isNavActive(label, href);
            if (label === "Brands") {
              return (
                <div
                  key={label}
                  className="relative"
                  onMouseEnter={() => setBrandsOpen(true)}
                  onMouseLeave={() => setBrandsOpen(false)}
                >
                  <Link
                    href="/brands"
                    onClick={() => setBrandsOpen(false)}
                    className={`relative flex items-center gap-1 py-1.5 transition-colors ${isActive
                        ? isLight
                          ? "text-[#9A6F21] font-medium"
                          : "text-[#e6c27a]"
                        : isLight
                          ? "text-[#1A1D24]/80 hover:text-[#9A6F21]"
                          : "text-slate-200/90 hover:text-[#f5da93]"
                      }`}
                  >
                    <span>Brands</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${brandsOpen
                          ? `rotate-180 ${isLight ? "text-[#9A6F21]" : "text-[#e6c27a]"}`
                          : ""
                        }`}
                    />
                    {isActive && (
                      <span className="absolute -bottom-0.5 left-0 right-0 flex items-center justify-center">
                        <span
                          className={`w-full h-px ${isLight ? "bg-[#9A6F21]/70" : "bg-[#d4af63]/70"
                            }`}
                        />
                        <span
                          className={`absolute w-1 h-1 rounded-full ${isLight
                              ? "bg-[#9A6F21] shadow-[0_0_6px_#9A6F21]"
                              : "bg-[#fce6ae] shadow-[0_0_6px_#fce6ae]"
                            }`}
                        />
                      </span>
                    )}
                  </Link>

                  {brandsOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-60">
                      <div
                        className={`rounded-xl backdrop-blur-xl shadow-2xl p-1.5 ${isLight
                            ? "bg-white/95 border border-[#C9A45C]/35"
                            : "bg-[#111318]/95 border border-[#d4af63]/30"
                          }`}
                      >
                        {PORTFOLIO_BRANDS.map((brand) => (
                          <Link
                            key={brand}
                            href={BRAND_ABOUT_ANCHORS[brand] ?? "/brands"}
                            onClick={() => setBrandsOpen(false)}
                            className={`block px-3.5 py-2 rounded-lg text-xs transition-colors ${isLight
                                ? "text-[#1A1D24] hover:bg-[#FAF6EE] hover:text-[#9A6F21]"
                                : "text-slate-200 hover:bg-[#d4af63]/15 hover:text-[#f5da93]"
                              }`}
                          >
                            {brand}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={label}
                href={href}
                className={`relative py-1.5 transition-colors ${isActive
                    ? isLight
                      ? "text-[#9A6F21] font-medium"
                      : "text-[#e6c27a]"
                    : isLight
                      ? "text-[#1A1D24]/80 hover:text-[#9A6F21]"
                      : "text-slate-200/90 hover:text-[#f5da93]"
                  }`}
              >
                {label}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-0 right-0 flex items-center justify-center">
                    <span
                      className={`w-full h-px ${isLight ? "bg-[#9A6F21]/70" : "bg-[#d4af63]/70"
                        }`}
                    />
                    <span
                      className={`absolute w-1 h-1 rounded-full ${isLight
                          ? "bg-[#9A6F21] shadow-[0_0_6px_#9A6F21]"
                          : "bg-[#fce6ae] shadow-[0_0_6px_#fce6ae]"
                        }`}
                    />
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal("enquire")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_4px_20px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all cursor-pointer"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className={`lg:hidden p-2 rounded-full border transition-colors cursor-pointer ${isLight
              ? "border-[#C9A45C]/50 text-[#9A6F21] hover:bg-[#C9A45C]/10"
              : "border-[#d4af63]/35 text-[#f3d082] hover:bg-[#d4af63]/10"
            }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`lg:hidden mx-5 mt-2 rounded-2xl backdrop-blur-xl p-4 shadow-2xl space-y-3 ${isLight
              ? "bg-white/95 border border-[#C9A45C]/35"
              : "bg-[#111318]/95 border border-[#d4af63]/30"
            }`}
        >
          <div className="flex flex-col gap-1">
            {navItems.map(({ label, href }) => {
              const isActive = isNavActive(label, href);
              return (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2 rounded-xl text-sm ${isActive
                      ? isLight
                        ? "bg-[#FAF6EE] text-[#9A6F21] font-medium"
                        : "bg-[#d4af63]/15 text-[#e6c27a]"
                      : isLight
                        ? "text-[#1A1D24] hover:bg-[#FAF6EE]"
                        : "text-slate-200 hover:bg-white/5"
                    }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenModal("enquire");
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </header>
  );
}
