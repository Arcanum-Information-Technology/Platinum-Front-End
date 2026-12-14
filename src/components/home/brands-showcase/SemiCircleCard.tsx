"use client";

import Image from "next/image";
import { motion, useTransform, type MotionValue } from "framer-motion";
import type { BrandShowcaseItem } from "./brandsData";

// Semi-circle dial geometry aligned to the glowing champagne-gold arc
const ARC_RADIUS = 1360;
const STEP_ANGLE_DEG = 6.5;
const ROTATE_FACTOR = 0.64;

interface SemiCircleCardProps {
  brand: BrandShowcaseItem;
  index: number;
  isActive: boolean;
  activeFloat: MotionValue<number>;
  onSelect: (idx: number) => void;
}

export default function SemiCircleCard({
  brand,
  index,
  isActive,
  activeFloat,
  onSelect,
}: SemiCircleCardProps) {
  const x = useTransform(activeFloat, (af) => {
    const thetaRad = ((index - af) * STEP_ANGLE_DEG * Math.PI) / 180;
    return ARC_RADIUS * Math.sin(thetaRad);
  });

  const y = useTransform(activeFloat, (af) => {
    const thetaRad = ((index - af) * STEP_ANGLE_DEG * Math.PI) / 180;
    return ARC_RADIUS * (1 - Math.cos(thetaRad));
  });

  const rotate = useTransform(
    activeFloat,
    (af) => (index - af) * STEP_ANGLE_DEG * ROTATE_FACTOR
  );

  const scale = useTransform(activeFloat, (af) => {
    const dist = Math.abs(index - af);
    return Math.max(0.84, 1.12 - dist * 0.075);
  });

  const opacity = useTransform(activeFloat, (af) => {
    const dist = Math.abs(index - af);
    if (dist > 2.75) {
      return Math.max(0, 1 - (dist - 2.75) * 0.9);
    }
    return Math.max(0.7, 1 - dist * 0.1);
  });

  const zIndex = useTransform(activeFloat, (af) =>
    Math.round(50 - Math.abs(index - af) * 10)
  );

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(index)}
      style={{ x, y, rotate, scale, opacity, zIndex }}
      whileHover={{ scale: isActive ? 1.14 : 0.98 }}
      whileTap={{ scale: 0.96 }}
      className={`absolute top-2 left-1/2 -translate-x-1/2 w-[136px] lg:w-[148px] p-2 rounded-xl bg-[#FFF9F0] flex flex-col items-center text-center cursor-pointer will-change-transform transition-shadow duration-300 ${
        isActive
          ? "brand-card-active"
          : "brand-card border border-[#C99A3D]/20 hover:border-[#C99A3D]/55"
      }`}
    >
      <div className="relative w-full h-14 overflow-hidden rounded-lg bg-white">
        <Image
          src={isActive ? brand.logo : brand.photo}
          alt={brand.name}
          fill
          unoptimized
          className={
            isActive ? "object-contain p-1 mix-blend-multiply" : "object-cover"
          }
        />
      </div>

      <span
        className={`mt-1.5 leading-tight line-clamp-1 ${
          isActive
            ? "text-[11px] font-bold text-[#0C0C10] tracking-wide"
            : "font-serif text-[10.5px] font-medium text-[#2A2620]"
        }`}
      >
        {isActive ? brand.name : brand.shortLabel}
      </span>
    </motion.button>
  );
}
