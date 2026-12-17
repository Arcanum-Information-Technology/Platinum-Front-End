"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Save } from "lucide-react";
import {
  DEFAULT_HOME_CONTENT,
  mergeHomeContent,
  type HomePageContent,
} from "@/lib/homeContent";
import { fetchPageBySlug, updatePageApi } from "@/lib/api";

export default function AdminHoursPage() {
  const [pageId, setPageId] = useState<number | null>(null);
  const [content, setContent] = useState<HomePageContent>(DEFAULT_HOME_CONTENT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    fetchPageBySlug("/")
      .then((page) => {
        if (page) {
          setPageId(page.id);
          setContent(mergeHomeContent(page.sections));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!pageId) return;
    setSaving(true);
    try {
      await updatePageApi(pageId, {
        sections: content as unknown as Record<string, unknown>,
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
            Brands &amp; Portfolio
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Opening Hours
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage the weekly hospitality schedule shown on the public Reservations section.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedToast && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Saved to MySQL
            </span>
          )}
          <button
            type="submit"
            disabled={saving || loading}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C99A3D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#9C7024] disabled:opacity-60 cursor-pointer shadow-2xs"
          >
            <Save className="h-3.5 w-3.5" />
            {loading ? "Loading..." : saving ? "Saving..." : "Save Hours"}
          </button>
        </div>
      </div>

      <div className="max-w-2xl rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-2xs space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-[#EFEAE0]">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FAF2E1] text-[#855D19]">
            <Clock className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900">
              Weekly Hospitality Schedule
            </h2>
            <p className="text-xs text-gray-500">
              Changes reflect immediately on the public Home reservations card.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#F2EDE4]">
          {content.booking.openingHours.map((item, idx) => (
            <div
              key={item.day}
              className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:items-center"
            >
              <label className="text-sm font-semibold text-gray-900">
                {item.day}
              </label>
              <input
                type="text"
                value={item.hours}
                onChange={(e) => {
                  const next = [...content.booking.openingHours];
                  next[idx] = { ...item, hours: e.target.value };
                  setContent((prev) => ({
                    ...prev,
                    booking: { ...prev.booking, openingHours: next },
                  }));
                }}
                className="sm:col-span-2 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
