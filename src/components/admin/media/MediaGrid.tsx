import {
  Check,
  Copy,
  ExternalLink,
  Film,
  Image as ImageIcon,
  Trash2,
} from "lucide-react";
import type { MediaAssetItem } from "@/app/api/media/route";

interface MediaGridProps {
  items: MediaAssetItem[];
  loading: boolean;
  copiedUrl: string | null;
  onCopy: (url: string) => void;
  onDelete: (item: MediaAssetItem) => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function MediaGrid({
  items,
  loading,
  copiedUrl,
  onCopy,
  onDelete,
}: MediaGridProps) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-[#E6DFD3] bg-white p-12 text-center text-sm text-gray-500">
        Loading media assets...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E6DFD3] bg-white p-12 text-center text-sm text-gray-500">
        No photos or videos found. Upload your first media file above.
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => {
        const isCopied = copiedUrl === item.url;
        return (
          <div
            key={item.id}
            className="group overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs flex flex-col"
          >
            <div className="relative aspect-video bg-[#FAF8F4] overflow-hidden border-b border-[#EFEAE0]">
              {item.kind === "video" ? (
                <video
                  src={item.url}
                  controls
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={item.url}
                  alt={item.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              )}
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-gray-800 border border-[#E6DFD3] backdrop-blur-xs">
                {item.kind === "video" ? (
                  <>
                    <Film className="h-3 w-3 text-[#9C7024]" /> Video
                  </>
                ) : (
                  <>
                    <ImageIcon className="h-3 w-3 text-[#9C7024]" /> Photo
                  </>
                )}
              </span>
            </div>

            <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-gray-900">
                  {item.name}
                </p>
                <p className="mt-0.5 text-[11px] text-gray-500">
                  {formatBytes(item.size)}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onCopy(item.url)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19] transition-colors cursor-pointer"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy URL
                    </>
                  )}
                </button>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open media in new tab"
                  className="rounded-lg border border-gray-300 bg-white p-1.5 text-gray-700 hover:border-[#C99A3D] hover:text-[#855D19] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                {item.deletable && (
                  <button
                    type="button"
                    onClick={() => onDelete(item)}
                    title="Delete uploaded media"
                    className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
