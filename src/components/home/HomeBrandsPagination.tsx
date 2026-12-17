"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface HomeBrandsPaginationProps {
  brands: { name: string }[];
  activeIndex: number;
  onSelect: (idx: number) => void;
}

export function HomeBrandsPagination({
  brands,
  activeIndex,
  onSelect,
}: HomeBrandsPaginationProps) {
  return (
    <div className="hidden md:flex flex-col items-center justify-center gap-2.5 mt-0">
      <div className="flex items-center gap-1.5">
        {brands.map((brand, idx) => (
          <motion.button
            key={brand.name}
            type="button"
            aria-label={`Select ${brand.name}`}
            onClick={() => onSelect(idx)}
            animate={{
              width: idx === activeIndex ? 20 : 6,
              backgroundColor:
                idx === activeIndex ? "#C99A3D" : "rgba(201, 154, 61, 0.35)",
            }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="h-1.5 rounded-full cursor-pointer"
          />
        ))}
      </div>

      <div className="hidden md:flex items-center gap-3 w-full max-w-md justify-center">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C99A3D]/55" />
        <div className="flex flex-col items-center gap-1">
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-6 rounded-full gold-arc bg-[#FFF9F0]/90 flex items-center justify-center text-[#9C7024]"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </motion.span>
          <span className="text-[10px] tracking-[0.14em] text-[#5E584E]">
            Scroll to explore
          </span>
        </div>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C99A3D]/55" />
      </div>
    </div>
  );
}
