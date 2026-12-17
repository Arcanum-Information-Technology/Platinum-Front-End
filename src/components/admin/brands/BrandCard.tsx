import Link from "next/link";
import { ExternalLink, MapPin, Pencil, Trash2 } from "lucide-react";
import type { BrandItem } from "@/data/brands";

interface BrandCardProps {
  brand: BrandItem;
  onDelete: (slug: string) => void;
}

export function BrandCard({ brand, onDelete }: BrandCardProps) {
  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs hover:border-[#C99A3D]/60 transition-all">
      {/* Brand Image Banner */}
      <div className="relative h-44 w-full bg-stone-100 overflow-hidden">
        <img
          src={brand.photo}
          alt={brand.name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {brand.logo && (
          <div className="absolute bottom-3 left-3 h-10 w-10 overflow-hidden rounded-lg border border-white/80 bg-white shadow-md">
            <img
              src={brand.logo}
              alt={`${brand.name} logo`}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <Link
          href={`/brands/${brand.slug}`}
          target="_blank"
          className="absolute top-3 right-3 rounded-lg border border-white/60 bg-white/90 p-1.5 text-stone-700 hover:text-[#9C7024] shadow-xs transition-colors"
          title="View public brand page"
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <span className="inline-block rounded-md bg-[#FAF2E1] border border-[#C99A3D]/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#855D19]">
            {brand.category}
          </span>
          <h2 className="mt-2 text-lg font-bold text-gray-900">{brand.name}</h2>

          <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-gray-600">
            <MapPin className="h-3.5 w-3.5 text-[#855D19] shrink-0" />
            {brand.location}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-gray-600 line-clamp-3">
            {brand.shortDescription}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#EFEAE0] flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {brand.filterGroups.slice(0, 2).map((fg) => (
              <span
                key={fg}
                className="rounded-full bg-[#FAF8F4] border border-stone-200 px-2 py-0.5 text-[10px] text-stone-600"
              >
                {fg}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={`/admin/brands/${brand.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#1A1D24] hover:border-[#C99A3D] hover:text-[#9C7024] transition-colors"
            >
              <Pencil className="h-3 w-3" />
              Edit
            </Link>
            <button
              type="button"
              onClick={() => onDelete(brand.slug)}
              className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100 cursor-pointer"
              title="Delete brand"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
