"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import type { EventPhoto } from "@/data/cateringPhotos";

export default function ShowcasePhotoCard({
  photo,
  onClick,
}: {
  photo: EventPhoto;
  onClick: () => void;
}) {
  return (
    <div className="group rounded-2xl border border-[#d4af63]/30 bg-[#121620] overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.35)] hover:border-[#d4af63]/75 transition-all duration-300">
      <button
        type="button"
        onClick={onClick}
        className="w-full text-left cursor-pointer focus:outline-none"
        aria-label={`View larger image: ${photo.caption}`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090B10]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            unoptimized
            className={`object-cover ${photo.objectPosition ?? "object-center"} group-hover:scale-105 transition-transform duration-500`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/70 via-transparent to-transparent opacity-80" />
          <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#0B0D12]/70 border border-[#d4af63]/40 flex items-center justify-center text-[#e6cf9f] opacity-0 group-hover:opacity-100 transition-opacity">
            <Expand className="w-3.5 h-3.5" />
          </span>
        </div>
        <div className="px-4 py-3 border-t border-[#d4af63]/15">
          <p className="text-xs sm:text-[13px] font-medium text-[#f2eadb] leading-snug">
            {photo.caption}
          </p>
        </div>
      </button>
    </div>
  );
}
