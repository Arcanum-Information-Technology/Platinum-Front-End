"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { EventPhoto } from "@/data/cateringPhotos";

interface ShowcaseLightboxProps {
  photo: EventPhoto;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ShowcaseLightbox({
  photo,
  onClose,
  onPrev,
  onNext,
}: ShowcaseLightboxProps) {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, onPrev, onNext]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const startX = touchStartX.current;
          const endX = e.changedTouches[0]?.clientX ?? null;
          if (startX !== null && endX !== null) {
            const diff = startX - endX;
            if (diff > 40) onNext();
            else if (diff < -40) onPrev();
          }
          touchStartX.current = null;
        }}
        className="relative w-full max-w-4xl rounded-sm border border-[#D4AF63]/45 bg-[#11151E] overflow-hidden shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#0B0D12]/80 border border-[#D4AF63]/45 text-[#F6F1E7] hover:text-[#E6CF9F] flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-[#0B0D12]/80 border border-[#D4AF63]/45 text-[#F6F1E7] hover:text-[#E6CF9F] flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next image"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-[#0B0D12]/80 border border-[#D4AF63]/45 text-[#F6F1E7] hover:text-[#E6CF9F] flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
        <div className="relative w-full h-[65vh] sm:h-[75vh] bg-[#090B10]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            unoptimized
            className="object-contain"
          />
        </div>
        <div className="px-5 py-3.5 border-t border-[#D4AF63]/20 text-center">
          <p className="text-xs sm:text-sm text-[#E6CF9F] font-medium">
            {photo.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
