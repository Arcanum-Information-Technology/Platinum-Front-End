"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { BrandShowcaseItem } from "./brandsData";

interface MobileBrandsStripProps {
  brands: BrandShowcaseItem[];
  activeIndex: number;
  onSelect: (idx: number) => void;
}

export default function MobileBrandsStrip({
  brands,
  activeIndex,
  onSelect,
}: MobileBrandsStripProps) {
  const total = brands.length;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 md:hidden">
      {brands.map((brand, idx) => {
        const isActive = idx === activeIndex;
        const isLastOdd = idx === total - 1;
        return (
          <motion.button
            key={brand.name}
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(idx)}
            className={`relative rounded-xl p-3 bg-[#FFF9F0] text-center transition-colors cursor-pointer flex flex-col items-center justify-center ${
              isLastOdd ? "col-span-2 sm:col-span-2" : ""
            } ${
              isActive
                ? "brand-card-active"
                : "brand-card border border-[#C99A3D]/25 opacity-90"
            }`}
          >
            <div
              className={`relative w-full h-11 mb-2 overflow-hidden rounded-md bg-white ${
                isLastOdd ? "max-w-[160px]" : ""
              }`}
            >
              <Image
                src={isActive ? brand.logo : brand.photo}
                alt={brand.name}
                fill
                unoptimized
                className={
                  isActive
                    ? "object-contain p-0.5 mix-blend-multiply"
                    : "object-cover"
                }
              />
            </div>
            <span className="font-serif text-xs font-semibold text-[#0C0C10] line-clamp-1">
              {brand.name}
            </span>
            <span className="text-[9.5px] text-[#6B717E] mt-0.5 line-clamp-1">
              {brand.category}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
