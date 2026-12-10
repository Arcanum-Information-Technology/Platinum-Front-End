import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FEATURED_BRANDS = [
  {
    name: "Shakespeare",
    category: "Victorian Café & Bistro",
    image: "/images/brand-shakespeare.jpg",
    href: "https://shakespeare.ae/",
  },
  {
    name: "Otantik Café & Restaurant",
    category: "Levantine & Grill",
    image: "/images/brand-otantik.jpg",
  },
  {
    name: "Chinese Connection",
    category: "Contemporary Asian",
    image: "/images/brand-chinese.jpg",
    href: "https://chineseconnection.ae/",
  },
  {
    name: "Gibran & Co",
    category: "Artisanal Lebanese",
    image: "/images/brand-gibran.jpg",
  },
  {
    name: "Istanbul Tantouni",
    category: "Authentic Turkish",
    image: "/images/brand-istanbul-v2.jpg",
    isLogo: true,
  },
  {
    name: "Shawarma King",
    category: "Gourmet Street Craft",
    image: "/images/brand-shawarma.jpg",
    isLogo: true,
  },
  {
    name: "BOGO",
    category: "Signature Smash Burgers",
    image: "/images/brand-bogo.jpg",
    isLogo: true,
  },
];

export default function HomeBrandsShowcase() {
  return (
    <section
      id="our-brands"
      className="relative w-full bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5 mb-3">
              <span className="w-8 h-px bg-[#B38728]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8A631D]">
                Our Portfolio
              </span>
            </div>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-[1.12]">
              <span className="text-[#1A1D24]">A Diverse Family of </span>
              <span className="text-gold-dark">Culinary Brands</span>
            </h2>
          </div>

          <Link
            href="/about-us"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#8A631D] hover:text-[#6E4D12] transition-colors shrink-0"
          >
            <span>Discover Our Story</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#9A6F21]" />
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
          {FEATURED_BRANDS.map((brand) => {
            const cardClasses =
              "group w-[calc(50%-10px)] sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] aspect-square rounded-2xl overflow-hidden border border-[#C9A45C]/35 bg-white hover:border-[#B38728]/75 shadow-sm hover:shadow-md transition-all flex flex-col";
            const cardInner = (
              <>
                <div className="relative flex-1 w-full overflow-hidden bg-white">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    unoptimized
                    className={
                      brand.isLogo
                        ? "object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                        : "object-cover group-hover:scale-105 transition-transform duration-500"
                    }
                  />
                </div>
                <div className="px-3.5 py-3 flex flex-col items-center justify-center text-center bg-white border-t border-[#F0E8D8] shrink-0">
                  <span className="font-serif text-sm sm:text-[15px] text-[#1A1D24] group-hover:text-[#8A631D] transition-colors leading-snug">
                    {brand.name}
                  </span>
                  <span className="text-[10px] sm:text-[10.5px] tracking-wider uppercase text-[#6B717E] mt-1">
                    {brand.category}
                  </span>
                </div>
              </>
            );

            if (brand.href) {
              return (
                <a
                  key={brand.name}
                  href={brand.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClasses}
                >
                  {cardInner}
                </a>
              );
            }

            return (
              <div key={brand.name} className={cardClasses}>
                {cardInner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
