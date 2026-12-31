"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Trash2, Upload } from "lucide-react";
import type { EventPhoto } from "@/data/cateringPhotos";
import { uploadImageApi } from "@/lib/api";

interface CateringGalleryEditorProps {
  photos: EventPhoto[];
  onChange: (next: EventPhoto[]) => void;
}

export default function CateringGalleryEditor({
  photos,
  onChange,
}: CateringGalleryEditorProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [customUrl, setCustomUrl] = useState("");
  const [customCaption, setCustomCaption] = useState("");

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadError(null);
    try {
      const existingSrcs = new Set(photos.map((p) => p.src));
      const added: EventPhoto[] = [];
      for (const file of Array.from(files)) {
        const url = await uploadImageApi(file, "library");
        if (!existingSrcs.has(url)) {
          existingSrcs.add(url);
          const cleanName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
          added.push({
            src: url,
            alt: cleanName || "Catering event photo",
            caption: cleanName || "Catering Event Highlight",
            objectPosition: "object-top",
          });
        }
      }
      if (added.length > 0) onChange([...added, ...photos]);
    } catch (err) {
      setUploadError((err as Error).message || "Failed to upload image.");
    } finally {
      setUploading(false);
    }
  };

  const handleAddByUrl = () => {
    const src = customUrl.trim();
    if (!src) return;
    if (photos.some((p) => p.src === src)) {
      setUploadError("This image URL is already in the gallery.");
      return;
    }
    setUploadError(null);
    const caption = customCaption.trim() || "Catering Event Highlight";
    onChange([
      { src, alt: caption, caption, objectPosition: "object-top" },
      ...photos,
    ]);
    setCustomUrl("");
    setCustomCaption("");
  };

  const updateCaption = (idx: number, caption: string) => {
    onChange(
      photos.map((item, i) =>
        i === idx ? { ...item, caption, alt: caption } : item
      )
    );
  };

  const removePhoto = (idx: number) => {
    onChange(photos.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-wide cursor-pointer hover:brightness-105 transition-all">
          <Upload className="w-4 h-4" />
          <span>{uploading ? "Uploading..." : "Upload Event Photos"}</span>
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={uploading}
            onChange={(e) => {
              handleFiles(e.target.files);
              e.target.value = "";
            }}
            className="hidden"
          />
        </label>
        <span className="text-xs text-[#6B7280]">
          {photos.length} {photos.length === 1 ? "photo" : "photos"} in gallery
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
        <input
          type="text"
          value={customUrl}
          onChange={(e) => setCustomUrl(e.target.value)}
          placeholder="Or paste image URL (/images/... or https://...)"
          className="sm:col-span-6 rounded-lg border border-[#E5DCC8] bg-[#FAF6EE] px-3 py-2 text-xs text-[#1A1D24] focus:outline-none focus:border-[#B38728]"
        />
        <input
          type="text"
          value={customCaption}
          onChange={(e) => setCustomCaption(e.target.value)}
          placeholder="Caption (optional)"
          className="sm:col-span-4 rounded-lg border border-[#E5DCC8] bg-[#FAF6EE] px-3 py-2 text-xs text-[#1A1D24] focus:outline-none focus:border-[#B38728]"
        />
        <button
          type="button"
          onClick={handleAddByUrl}
          className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C9A45C] bg-white px-3 py-2 text-xs font-semibold text-[#8A631D] hover:bg-[#FAF6EE] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </div>

      {uploadError && (
        <p className="text-xs font-medium text-rose-600">{uploadError}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[460px] overflow-y-auto pr-1">
        {photos.map((photo, idx) => (
          <div
            key={`${idx}-${photo.src}`}
            className="rounded-xl border border-[#E5DCC8] bg-[#FAF6EE] overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[4/3] w-full bg-[#11151E]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                unoptimized
                className="object-cover object-top"
              />
              <button
                type="button"
                onClick={() => removePhoto(idx)}
                aria-label={`Remove ${photo.caption}`}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 text-white hover:bg-rose-600 flex items-center justify-center cursor-pointer transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-2.5">
              <input
                type="text"
                value={photo.caption}
                onChange={(e) => updateCaption(idx, e.target.value)}
                placeholder="Photo caption"
                className="w-full rounded-lg border border-[#E5DCC8] bg-white px-2.5 py-1.5 text-xs text-[#1A1D24] focus:outline-none focus:border-[#B38728]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
