"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type {
  CateringDivision,
  CateringEventType,
} from "@/data/cateringServices";

interface DivisionPanelProps {
  division: CateringDivision;
  index: number;
  onSelect: (type: CateringEventType) => void;
}

export default function DivisionPanel({
  division,
  index,
  onSelect,
}: DivisionPanelProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{
        duration: 1.15,
        delay: index * 0.14,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col justify-between"
    >
      <div>
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 7 + index * 0.8,
            delay: index * 0.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative aspect-[3/4] w-full overflow-hidden bg-[#14161D] mb-6"
        >
          <Image
            src={division.image}
            alt={division.imageAlt}
            fill
            unoptimized
            className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-out"
          />
        </motion.div>

        <div className="flex items-center gap-3 mb-3">
          <span className="w-8 h-px bg-[#B38728]/80" />
          <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
            {division.number} &mdash; {division.label}
          </span>
        </div>

        <h3 className="font-serif font-normal text-2xl sm:text-[28px] tracking-tight text-[#1A1D24] leading-[1.15] mb-3">
          {division.headline}
        </h3>

        <p className="text-[14.5px] sm:text-[15px] text-[#2C313A] leading-relaxed mb-6">
          {division.description}
        </p>
      </div>

      <div className="pt-4 border-t border-[#C9A45C]/30">
        <button
          type="button"
          onClick={() => onSelect(division.eventType)}
          className="group/btn inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#8A631D] hover:text-[#1A1D24] transition-colors cursor-pointer"
        >
          <span>{division.cta}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform duration-200" />
        </button>
      </div>
    </motion.article>
  );
}
