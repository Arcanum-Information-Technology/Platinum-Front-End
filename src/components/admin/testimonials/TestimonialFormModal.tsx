"use client";

import { useState, type FormEvent } from "react";
import { Upload, X } from "lucide-react";
import type { TestimonialItem } from "@/lib/adminTypes";
import { uploadImageApi } from "@/lib/api";
import {
  EDITOR_INPUT_CLASS,
  EDITOR_LABEL_CLASS,
} from "@/components/admin/editors/EditorFields";

interface TestimonialFormModalProps {
  initial?: TestimonialItem | null;
  saving: boolean;
  onClose: () => void;
  onSubmit: (payload: Omit<TestimonialItem, "id" | "createdAt">) => Promise<void>;
}

export function TestimonialFormModal({
  initial,
  saving,
  onClose,
  onSubmit,
}: TestimonialFormModalProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [role, setRole] = useState(initial?.role ?? "");
  const [badge, setBadge] = useState(initial?.badge ?? "VERIFIED PARTNER");
  const [location, setLocation] = useState(
    initial?.location ?? "United Arab Emirates"
  );
  const [quote, setQuote] = useState(initial?.quote ?? "");
  const [rating, setRating] = useState(initial?.rating ?? 5);
  const [avatar, setAvatar] = useState(
    initial?.avatar ?? "/images/default-avatar.jpg"
  );
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? true);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageApi(file);
      setAvatar(url);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSubmit({
      name,
      role,
      badge,
      location,
      quote,
      rating: Number(rating),
      avatar,
      isPublished,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-[#EFEAE0]">
          <h2 className="text-lg font-bold text-gray-900">
            {initial ? "Edit Testimonial" : "Add Testimonial"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-gray-500 hover:bg-gray-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={EDITOR_LABEL_CLASS}>Client / Partner Name *</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
            <div>
              <label className={EDITOR_LABEL_CLASS}>Role / Title *</label>
              <input
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
            <div>
              <label className={EDITOR_LABEL_CLASS}>Badge</label>
              <input
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
            <div>
              <label className={EDITOR_LABEL_CLASS}>Location</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label className={EDITOR_LABEL_CLASS}>Testimonial Quote *</label>
            <textarea
              required
              rows={3}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className={EDITOR_INPUT_CLASS}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 items-end">
            <div>
              <label className={EDITOR_LABEL_CLASS}>Star Rating (1–5)</label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className={EDITOR_INPUT_CLASS}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} Stars
                  </option>
                ))}
              </select>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-800 pb-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="accent-[#9C7024]"
              />
              Published on Home Page
            </label>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <img
              src={avatar || "/images/default-avatar.jpg"}
              alt="Avatar preview"
              onError={(e) => {
                e.currentTarget.src = "/images/default-avatar.jpg";
              }}
              className="h-12 w-12 rounded-full object-cover border border-[#E6DFD3]"
            />
            <label className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] cursor-pointer">
              <Upload className="h-3.5 w-3.5 text-[#855D19]" />
              {uploading ? "Uploading..." : "Upload Avatar Photo"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleUpload(e.target.files?.[0])}
              />
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#EFEAE0]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#9C7024] px-5 py-2 text-xs font-semibold text-white hover:bg-[#825B1A] disabled:opacity-60 cursor-pointer"
            >
              {saving ? "Saving..." : "Save Testimonial"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
