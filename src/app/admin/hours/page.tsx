"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Save } from "lucide-react";
import {
  DEFAULT_HOME_CONTENT,
  mergeHomeContent,
  type HomePageContent,
} from "@/lib/homeContent";
import { fetchPageBySlug, updatePageApi } from "@/lib/api";
import {
  formatScheduleRow,
  parseOpeningHoursToRows,
  type DayScheduleRow,
} from "@/components/admin/hours/hoursHelpers";

export default function AdminHoursPage() {
  const [pageId, setPageId] = useState<number | null>(null);
  const [content, setContent] = useState<HomePageContent>(DEFAULT_HOME_CONTENT);
  const [rows, setRows] = useState<DayScheduleRow[]>(() =>
    parseOpeningHoursToRows(DEFAULT_HOME_CONTENT.booking.openingHours)
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    fetchPageBySlug("/")
      .then((page) => {
        if (page) {
          setPageId(page.id);
          const merged = mergeHomeContent(page.sections);
          setContent(merged);
          setRows(parseOpeningHoursToRows(merged.booking.openingHours));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const updateRow = (idx: number, patch: Partial<DayScheduleRow>) => {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!pageId) return;
    setSaving(true);
    try {
      const updatedHours = rows.map(formatScheduleRow);
      const nextContent: HomePageContent = {
        ...content,
        booking: { ...content.booking, openingHours: updatedHours },
      };
      await updatePageApi(pageId, {
        sections: nextContent as unknown as Record<string, unknown>,
      });
      setContent(nextContent);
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
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Opening Hours Schedule
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage service hours for website display, contact pages, and Google Schema.org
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
            className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-950 hover:bg-[#C99A3D] hover:text-white disabled:opacity-60 cursor-pointer shadow-xs"
          >
            <Save className="h-3.5 w-3.5" />
            {loading ? "Loading..." : saving ? "Saving..." : "Save Schedule"}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-2xl rounded-2xl border border-[#E6DFD3] bg-white px-6 py-2 shadow-2xs divide-y divide-[#F2EDE4]">
        {rows.map((row, idx) => (
          <div
            key={row.day}
            className="py-4 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-2.5 w-32 shrink-0">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D4AF37]" />
              <span className="text-base font-bold text-gray-900">
                {row.day}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] px-3 py-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Hours:
              </span>
              <input
                type="time"
                value={row.startTime}
                onChange={(e) => updateRow(idx, { startTime: e.target.value })}
                className="bg-transparent text-xs font-semibold text-gray-900 outline-none"
              />
              <span className="text-gray-400">–</span>
              <input
                type="time"
                value={row.endTime}
                onChange={(e) => updateRow(idx, { endTime: e.target.value })}
                className="bg-transparent text-xs font-semibold text-gray-900 outline-none"
              />
            </div>
          </div>
        ))}
      </div>
    </form>
  );
}
