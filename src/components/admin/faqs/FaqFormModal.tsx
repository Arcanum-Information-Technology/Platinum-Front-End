"use client";

import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import type { FaqItem } from "@/lib/adminTypes";
import {
  EDITOR_INPUT_CLASS,
  EDITOR_LABEL_CLASS,
} from "@/components/admin/editors/EditorFields";

interface FaqFormModalProps {
  initial?: FaqItem | null;
  defaultOrder: number;
  saving: boolean;
  onClose: () => void;
  onSubmit: (payload: Omit<FaqItem, "id" | "createdAt">) => Promise<void>;
}

const CATEGORIES = ["CATERING", "GENERAL", "DINING", "FRANCHISE", "PARTNERSHIP"];

export function FaqFormModal({
  initial,
  defaultOrder,
  saving,
  onClose,
  onSubmit,
}: FaqFormModalProps) {
  const [question, setQuestion] = useState(initial?.question ?? "");
  const [answer, setAnswer] = useState(initial?.answer ?? "");
  const [category, setCategory] = useState(initial?.category ?? "CATERING");
  const [sortOrder, setSortOrder] = useState(initial?.sortOrder ?? defaultOrder);
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? true);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSubmit({
      question,
      answer,
      category,
      sortOrder: Number(sortOrder),
      isPublished,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#EFEAE0]">
          <h2 className="text-lg font-bold text-gray-900">
            {initial ? "Edit FAQ" : "Add FAQ"}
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
          <div>
            <label className={EDITOR_LABEL_CLASS}>Question *</label>
            <input
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className={EDITOR_INPUT_CLASS}
            />
          </div>

          <div>
            <label className={EDITOR_LABEL_CLASS}>Answer *</label>
            <textarea
              required
              rows={4}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className={EDITOR_INPUT_CLASS}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={EDITOR_LABEL_CLASS}>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={EDITOR_INPUT_CLASS}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={EDITOR_LABEL_CLASS}>Display Order</label>
              <input
                type="number"
                min={1}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="accent-[#9C7024]"
            />
            Published
          </label>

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
              {saving ? "Saving..." : "Save FAQ"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
