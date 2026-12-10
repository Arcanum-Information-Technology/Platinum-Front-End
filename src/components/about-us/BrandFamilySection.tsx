import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BRAND_CARDS = [
  {
    name: "Shakespeare",
    image: "/images/brand-shakespeare.jpg",
    alt: "Shakespeare vintage café and restaurant interior",
  },
  {
    name: "Otantik Café & Restaurant",
    image: "/images/brand-otantik.jpg",
    alt: "Otantik Café & Restaurant artisanal dish",
  },
  {
    name: "Chinese Connection",
    image: "/images/brand-chinese.jpg",
    alt: "Chinese Connection gourmet wok noodles",
  },
  {
    name: "Gibran & Co",
    image: "/images/brand-gibran.jpg",
    alt: "Gibran & Co fine dining restaurant",
  },
  {
    name: "Istanbul Tantouni",
    image: "/images/brand-istanbul.jpg",
    alt: "Istanbul Tantouni traditional Turkish dining",
  },
  {
    name: "Shawarma King",
    image: "/images/brand-shawarma.jpg",
    alt: "Shawarma King gourmet grilled shawarma",
  },
  {
    name: "BOGO",
    image: "/images/brand-bogo.jpg",
    alt: "BOGO gourmet double cheeseburger",
  },
];

export default function BrandFamilySection() {
  return (
    <div className="mt-16 sm:mt-20">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
        <h2 className="font-serif font-normal text-xl sm:text-2xl text-[#1A1D24] shrink-0">
          A Diverse Family of Food &amp; Beverage Brands
        </h2>
        <span
          aria-hidden="true"
          className="hidden md:block h-px flex-1 bg-[#B38728]/35 mx-2"
        />
        <Link
          href="/#our-brands"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A631D] hover:text-[#6E4D12] transition-colors shrink-0"
        >
          <span>Explore Our Brands</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#9A6F21]" />
        </Link>
      </div>

      <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
        {BRAND_CARDS.map((brand) => (
          <Link
            key={brand.name}
            href="/#our-brands"
            className="group w-[calc(50%-10px)] sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] aspect-square rounded-2xl overflow-hidden border border-[#C9A45C]/35 bg-white hover:border-[#B38728]/75 shadow-sm hover:shadow-md transition-all flex flex-col"
          >
            <div className="relative flex-1 w-full overflow-hidden bg-white">
              <Image
                src={brand.image}
                alt={brand.alt}
                fill
                unoptimized
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="px-3.5 py-3 flex items-center justify-center text-center bg-white border-t border-[#F0E8D8] shrink-0">
              <span className="font-serif text-sm sm:text-[15px] text-[#1A1D24] group-hover:text-[#8A631D] transition-colors leading-snug">
                {brand.name}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
