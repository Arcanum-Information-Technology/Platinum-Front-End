"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Search, Upload } from "lucide-react";
import type { MediaAssetItem } from "@/app/api/media/route";
import { fetchPageBySlug, uploadImageApi } from "@/lib/api";
import type { CateringPageContent } from "@/lib/subpageContent";
import { MediaGrid } from "@/components/admin/media/MediaGrid";
import { DeleteConfirmModal } from "@/components/admin/DeleteConfirmModal";

type MediaFilter = "all" | "image" | "video";

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaAssetItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<MediaFilter>("all");
  const [search, setSearch] = useState("");
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<MediaAssetItem | null>(
    null
  );

  const loadMedia = useCallback(async () => {
    setLoading(true);
    try {
      const [res, cateringPage] = await Promise.all([
        fetch("/api/media", { cache: "no-store" }),
        fetchPageBySlug("/catering").catch(() => null),
      ]);
      const baseItems = res.ok ? ((await res.json()) as MediaAssetItem[]) : [];
      const seen = new Set(baseItems.map((i) => i.url));
      const sec = cateringPage?.sections as
        | Partial<CateringPageContent>
        | undefined;
      const extra: MediaAssetItem[] = (sec?.gallery ?? [])
        .filter((p) => p.src && !seen.has(p.src))
        .map((p, idx) => ({
          id: `catering-${idx}-${p.src.slice(0, 24)}`,
          name: p.caption || `Showcase Photo ${idx + 1}`,
          url: p.src,
          kind: "image",
          size: p.src.startsWith("data:") ? Math.round((p.src.length * 3) / 4) : 0,
          modifiedAt: new Date().toISOString(),
          deletable: false,
        }));
      setItems([...extra, ...baseItems]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      for (const file of Array.from(files)) {
        await uploadImageApi(file, "library");
      }
      await loadMedia();
    } catch (err) {
      setError((err as Error).message || "Failed to upload media");
    } finally {
      setUploading(false);
    }
  };

  const handleCopy = (url: string) => {
    const fullUrl =
      typeof window !== "undefined" ? `${window.location.origin}${url}` : url;
    navigator.clipboard.writeText(fullUrl);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 1500);
  };

  const handleDelete = async (item: MediaAssetItem) => {
    const res = await fetch(`/api/media?url=${encodeURIComponent(item.url)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((x) => x.id !== item.id));
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== "all" && item.kind !== filter) return false;
      if (q && !item.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [items, filter, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
            Content &amp; Media
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Media Library
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Upload and manage photos (JPG, PNG, WebP) and videos (MP4, WebM, MOV) for your brands and pages.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 rounded-xl bg-[#9C7024] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#825B1A] transition-colors cursor-pointer shadow-xs shrink-0">
          <Upload className="h-4 w-4" />
          <span>{uploading ? "Uploading..." : "Upload Photo / Video"}</span>
          <input
            type="file"
            multiple
            accept="image/*,video/mp4,video/webm,video/quicktime"
            disabled={uploading}
            onChange={(e) => {
              handleUpload(e.target.files);
              e.target.value = "";
            }}
            className="hidden"
          />
        </label>
      </div>

      {error && (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-2xs">
        <div className="flex items-center gap-2">
          {(
            [
              { key: "all", label: `All (${items.length})` },
              {
                key: "image",
                label: `Photos (${items.filter((i) => i.kind === "image").length})`,
              },
              {
                key: "video",
                label: `Videos (${items.filter((i) => i.kind === "video").length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer border ${
                filter === tab.key
                  ? "bg-[#FAF2E1] text-[#7A5312] border-[#C99A3D]/45"
                  : "bg-[#FAF8F4] text-gray-600 border-gray-300 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm text-gray-900 sm:w-72 focus-within:border-[#C99A3D] focus-within:bg-white">
          <Search className="h-4 w-4 text-gray-500 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search media by filename..."
            className="w-full bg-transparent outline-none placeholder:text-gray-500 text-sm"
          />
        </div>
      </div>

      <MediaGrid
        items={filtered}
        loading={loading}
        copiedUrl={copiedUrl}
        onCopy={handleCopy}
        onDelete={(item) => setPendingDelete(item)}
      />

      <DeleteConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete Media File"
        description={
          pendingDelete
            ? `Are you sure you want to delete "${pendingDelete.name}"? This action cannot be undone.`
            : ""
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) {
            handleDelete(pendingDelete);
            setPendingDelete(null);
          }
        }}
      />
    </div>
  );
}
