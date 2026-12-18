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

      <div className="rounded-2xl border border-[#E6DFD3] bg-white px-6 py-2 shadow-2xs divide-y divide-[#F2EDE4]">
        {rows.map((row, idx) => (
          <div key={row.day} className="py-5 space-y-3">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2.5 w-32 shrink-0">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    row.closed ? "bg-rose-500" : "bg-[#D4AF37]"
                  }`}
                />
                <span className="text-base font-bold text-gray-900">
                  {row.day}
                </span>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer mr-2">
                <input
                  type="checkbox"
                  checked={row.closed}
                  onChange={(e) => updateRow(idx, { closed: e.target.checked })}
                  className="h-4 w-4 rounded border-gray-300 accent-[#9C7024]"
                />
                Closed This Day
              </label>

              <div className="flex flex-wrap items-center gap-3 flex-1">
                <div className="inline-flex items-center gap-2 rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] px-3 py-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Slot 1:
                  </span>
                  <input
                    type="time"
                    disabled={row.closed}
                    value={row.slot1Start}
                    onChange={(e) => updateRow(idx, { slot1Start: e.target.value })}
                    className="bg-transparent text-xs font-semibold text-gray-900 outline-none disabled:opacity-40"
                  />
                  <span className="text-gray-400">–</span>
                  <input
                    type="time"
                    disabled={row.closed}
                    value={row.slot1End}
                    onChange={(e) => updateRow(idx, { slot1End: e.target.value })}
                    className="bg-transparent text-xs font-semibold text-gray-900 outline-none disabled:opacity-40"
                  />
                </div>

                <div className="inline-flex items-center gap-2 rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] px-3 py-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Slot 2:
                  </span>
                  <input
                    type="time"
                    disabled={row.closed}
                    value={row.slot2Start}
                    onChange={(e) => updateRow(idx, { slot2Start: e.target.value })}
                    className="bg-transparent text-xs font-semibold text-gray-900 outline-none disabled:opacity-40"
                  />
                  <span className="text-gray-400">–</span>
                  <input
                    type="time"
                    disabled={row.closed}
                    value={row.slot2End}
                    onChange={(e) => updateRow(idx, { slot2End: e.target.value })}
                    className="bg-transparent text-xs font-semibold text-gray-900 outline-none disabled:opacity-40"
                  />
                </div>
              </div>
            </div>

            <div className="sm:pl-36">
              <input
                type="text"
                value={row.note}
                onChange={(e) => updateRow(idx, { note: e.target.value })}
                placeholder="Service note (e.g., Breakfast, Lunch & Corporate Dining)"
                className="w-full rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] px-4 py-2 text-xs text-gray-800 outline-none focus:border-[#C99A3D] focus:bg-white"
              />
            </div>
          </div>
        ))}
      </div>
    </form>
  );
}
