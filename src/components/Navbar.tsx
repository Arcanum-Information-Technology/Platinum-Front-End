"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import { fetchBrands, fetchPublicPages } from "@/lib/api";
import MobileNavDrawer from "./navbar/MobileNavDrawer";
import {
  BRAND_ABOUT_ANCHORS,
  BRAND_EXTERNAL_LINKS,
  NAV_ITEMS,
  PORTFOLIO_BRANDS,
  type ModalMode,
} from "./navbar/navData";

export {
  BRAND_ABOUT_ANCHORS,
  BRAND_EXTERNAL_LINKS,
  PORTFOLIO_BRANDS,
  type ModalMode,
};

interface NavbarProps {
  onOpenModal?: (mode: ModalMode) => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const pathname = usePathname();
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navItems, setNavItems] = useState<Array<{ label: string; href: string }>>(
    () => [...NAV_ITEMS]
  );
  const [navBrands, setNavBrands] = useState<Array<{ name: string; href: string }>>(() =>
    PORTFOLIO_BRANDS.map((name) => ({
      name,
      href: BRAND_ABOUT_ANCHORS[name] ?? "/brands",
    }))
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    fetchBrands().then((brands) => {
      if (brands.length > 0) {
        setNavBrands(
          brands.map((b) => ({
            name: b.name,
            href: `/brands/${b.slug}`,
          }))
        );
      }
    });

    fetchPublicPages().then((pages) => {
      const customPages = pages
        .filter(
          (p) =>
            !p.isSystem &&
            p.showInNav !== false &&
            p.slug !== "/" &&
            !p.slug.startsWith("/brands/") &&
            !NAV_ITEMS.some((n) => n.href === p.slug)
        )
        .map((p) => ({
          label:
            p.title?.trim() ||
            p.slug
              .replace(/^\//, "")
              .replace(/-/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase()),
          href: p.slug,
        }));
      if (customPages.length > 0) {
        setNavItems([...NAV_ITEMS, ...customPages]);
      }
    });
  }, []);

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
      className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${scrolled ? "liquid-glass-nav" : "bg-transparent"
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
            className="hidden lg:inline-block h-7 w-px bg-white/20"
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
                      ? "text-[#e6c27a]"
                      : "text-slate-200/90 hover:text-[#f5da93]"
                      }`}
                  >
                    <span>Brands</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${brandsOpen ? "rotate-180 text-[#e6c27a]" : ""
                        }`}
                    />
                    {isActive && (
                      <span className="absolute -bottom-0.5 left-0 right-0 flex items-center justify-center">
                        <span className="w-full h-px bg-[#d4af63]/70" />
                        <span className="absolute w-1 h-1 rounded-full bg-[#fce6ae] shadow-[0_0_6px_#fce6ae]" />
                      </span>
                    )}
                  </Link>

                  {brandsOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-60">
                      <div className="rounded-xl bg-[#111318]/95 backdrop-blur-xl border border-[#d4af63]/30 shadow-2xl p-1.5">
                        {navBrands.map((brand) => (
                          <Link
                            key={brand.href}
                            href={brand.href}
                            onClick={() => setBrandsOpen(false)}
                            className="block px-3.5 py-2 rounded-lg text-xs text-slate-200 hover:bg-[#d4af63]/15 hover:text-[#f5da93] transition-colors"
                          >
                            {brand.name}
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
                  ? "text-[#e6c27a]"
                  : "text-slate-200/90 hover:text-[#f5da93]"
                  }`}
              >
                {label}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-0 right-0 flex items-center justify-center">
                    <span className="w-full h-px bg-[#d4af63]/70" />
                    <span className="absolute w-1 h-1 rounded-full bg-[#fce6ae] shadow-[0_0_6px_#fce6ae]" />
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_4px_20px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0d121c]" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 rounded-full border border-[#d4af63]/35 text-[#f3d082] hover:bg-[#d4af63]/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <MobileNavDrawer
          items={navItems}
          isNavActive={isNavActive}
          onClose={() => setMobileOpen(false)}
          onOpenModal={onOpenModal}
        />
      )}
    </header>
  );
}
