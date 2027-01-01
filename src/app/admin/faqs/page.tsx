"use client";

import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type { FaqItem } from "@/lib/adminTypes";
import {
  createFaqApi,
  deleteFaqApi,
  fetchFaqs,
  updateFaqApi,
} from "@/lib/api";
import { FaqFormModal } from "@/components/admin/faqs/FaqFormModal";
import { DeleteConfirmModal } from "@/components/admin/DeleteConfirmModal";

export default function AdminFaqsPage() {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<FaqItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<FaqItem | null>(null);

  useEffect(() => {
    fetchFaqs(true)
      .then(setFaqs)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (payload: Omit<FaqItem, "id" | "createdAt">) => {
    setSaving(true);
    try {
      if (editing) {
        const updated = await updateFaqApi(editing.id, payload);
        setFaqs((prev) =>
          prev
            .map((f) => (f.id === updated.id ? updated : f))
            .sort((a, b) => a.sortOrder - b.sortOrder)
        );
      } else {
        const created = await createFaqApi(payload);
        setFaqs((prev) =>
          [...prev, created].sort((a, b) => a.sortOrder - b.sortOrder)
        );
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (faq: FaqItem) => {
    const updated = await updateFaqApi(faq.id, {
      isPublished: !faq.isPublished,
    });
    setFaqs((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
  };

  const handleDelete = async (id: number) => {
    await deleteFaqApi(id);
    setFaqs((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Frequently Asked Questions
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage catering FAQs, event planning policies, and general questions
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-950 hover:bg-[#C99A3D] hover:text-white transition-colors cursor-pointer shadow-xs"
        >
          <Plus className="h-4 w-4" />
          Add FAQ
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EFEAE0] bg-[#FAF8F4] text-[11px] font-bold uppercase tracking-[0.12em] text-gray-600">
                <th className="px-6 py-3.5">Question</th>
                <th className="px-6 py-3.5">Category</th>
                <th className="px-6 py-3.5">Order</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EDE4] text-sm">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    Loading FAQs...
                  </td>
                </tr>
              ) : faqs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    No FAQs added yet.
                  </td>
                </tr>
              ) : (
                faqs.map((faq) => (
                  <tr
                    key={faq.id}
                    className="hover:bg-[#FAF8F4]/70 transition-colors"
                  >
                    <td className="px-6 py-4 max-w-xl">
                      <p className="font-semibold text-gray-900">
                        {faq.question}
                      </p>
                      <p className="mt-1 text-xs text-gray-600 line-clamp-2">
                        {faq.answer}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex rounded-full border border-[#C99A3D]/40 bg-[#FAF2E1] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#7A5312]">
                        {faq.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-700">
                      {faq.sortOrder}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleTogglePublished(faq)}
                        className={`rounded-full px-3 py-0.5 text-xs font-semibold cursor-pointer border ${
                          faq.isPublished
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-gray-100 text-gray-600 border-gray-300"
                        }`}
                      >
                        {faq.isPublished ? "Published" : "Draft"}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditing(faq);
                            setModalOpen(true);
                          }}
                          className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100 hover:text-gray-900 cursor-pointer"
                          title="Edit FAQ"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDelete(faq)}
                          className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Delete FAQ"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <FaqFormModal
          initial={editing}
          defaultOrder={faqs.length + 1}
          saving={saving}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSave}
        />
      )}

      <DeleteConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete FAQ"
        description={
          pendingDelete
            ? `Are you sure you want to delete "${pendingDelete.question}"? This action cannot be undone.`
            : ""
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) {
            handleDelete(pendingDelete.id);
            setPendingDelete(null);
          }
        }}
      />
    </div>
  );
}
