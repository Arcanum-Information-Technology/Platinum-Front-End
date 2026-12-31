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
    <button
      type="button"
      onClick={onClick}
      className="group relative block w-full text-left overflow-hidden rounded-sm border border-[#D4AF63]/20 hover:border-[#D4AF63]/70 bg-[#090B10] transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF63]"
      aria-label={`View larger image: ${photo.caption}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          unoptimized
          className={`object-cover ${photo.objectPosition ?? "object-center"} group-hover:scale-105 transition-transform duration-700 ease-out`}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0B0D12]/85 via-[#0B0D12]/25 to-transparent" />

        <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#0B0D12]/65 border border-[#D4AF63]/40 flex items-center justify-center text-[#E6CF9F] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
          <Expand className="w-3 h-3" />
        </span>

        <div className="absolute inset-x-0 bottom-0 px-3 sm:px-3.5 pb-2.5 pt-4">
          <p className="text-[11px] sm:text-xs font-medium text-[#F6F1E7] leading-snug line-clamp-2 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            {photo.caption}
          </p>
        </div>
      </div>
    </button>
  );
}
