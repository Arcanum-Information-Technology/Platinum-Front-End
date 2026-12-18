import { Globe, Share2 } from "lucide-react";

interface SeoLivePreviewProps {
  title: string;
  description: string;
  url: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}

export function SeoLivePreview({
  title,
  description,
  url,
  ogTitle,
  ogDescription,
  ogImage,
}: SeoLivePreviewProps) {
  const titleLen = title.trim().length;
  const descLen = description.trim().length;
  const domain = url.replace(/^https?:\/\//i, "").split("/")[0] || "platinumhospitality.ae";

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-600">
          <span className="inline-flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-[#9C7024]" />
            Google Search Preview
          </span>
          <span className="font-normal normal-case text-[11px] text-gray-500">
            Title: {titleLen} chars • Desc: {descLen} chars
          </span>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-3.5 space-y-1">
          <p className="text-xs text-emerald-800 truncate">{url}</p>
          <p className="text-base font-medium text-[#1a0dab] leading-snug line-clamp-1">
            {title || "Page Title | Platinum Hospitality Management"}
          </p>
          <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
            {description ||
              "Add a compelling meta description to improve search click-through rate."}
          </p>
        </div>

        <p className="text-[11px] text-gray-500">
          Tip: Aim for ~50–60 chars for titles and ~120–160 chars for descriptions.
        </p>
      </div>

      <div className="rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] p-4 space-y-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-600">
          <Share2 className="h-3.5 w-3.5 text-[#9C7024]" />
          Open Graph Social Preview
        </span>

        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <div className="h-28 w-full bg-gray-100 overflow-hidden">
            {ogImage ? (
              <img
                src={ogImage}
                alt="OG Preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-gray-400">
                No OG Image Selected
              </div>
            )}
          </div>
          <div className="p-3 space-y-0.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              {domain}
            </p>
            <p className="text-xs font-bold text-gray-900 line-clamp-1">
              {ogTitle || title || "Platinum Hospitality"}
            </p>
            <p className="text-[11px] text-gray-600 line-clamp-2">
              {ogDescription || description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
