"use client";

import { useEffect, useState } from "react";
import { Pencil, Plus, Star, Trash2 } from "lucide-react";
import type { TestimonialItem } from "@/lib/adminTypes";
import {
  createTestimonialApi,
  deleteTestimonialApi,
  fetchTestimonials,
  updateTestimonialApi,
} from "@/lib/api";
import { TestimonialFormModal } from "@/components/admin/testimonials/TestimonialFormModal";
import { DeleteConfirmModal } from "@/components/admin/DeleteConfirmModal";

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<TestimonialItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<TestimonialItem | null>(
    null
  );

  useEffect(() => {
    fetchTestimonials(true)
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (
    payload: Omit<TestimonialItem, "id" | "createdAt">
  ) => {
    setSaving(true);
    try {
      if (editing) {
        const updated = await updateTestimonialApi(editing.id, payload);
        setItems((prev) =>
          prev.map((x) => (x.id === updated.id ? updated : x))
        );
      } else {
        const created = await createTestimonialApi(payload);
        setItems((prev) => [...prev, created]);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    await deleteTestimonialApi(id);
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
            Content &amp; Media
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Testimonials
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage client and partner testimonials displayed on the main website.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#9C7024] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#825B1A] transition-colors cursor-pointer shadow-xs"
        >
          <Plus className="h-4 w-4" />
          Add Testimonial
        </button>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-12 text-center text-sm text-gray-500">
          Loading testimonials...
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#E6DFD3] bg-white p-5 shadow-2xs flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#C99A3D]/40 bg-[#FAF2E1] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#855D19]">
                    {item.badge}
                  </span>
                  <div className="flex items-center gap-1 text-[#C99A3D]">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-[#C99A3D]" />
                    ))}
                  </div>
                </div>

                <p className="text-sm italic text-gray-800 leading-relaxed">
                  “{item.quote}”
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#EFEAE0]">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.avatar || "/images/default-avatar.jpg"}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = "/images/default-avatar.jpg";
                    }}
                    className="h-10 w-10 rounded-full object-cover border border-[#E6DFD3] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {item.role} • {item.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(item);
                      setModalOpen(true);
                    }}
                    className="rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:border-[#C99A3D] cursor-pointer"
                    title="Edit testimonial"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(item)}
                    className="rounded-lg border border-rose-200 bg-rose-50 p-2 text-rose-600 hover:bg-rose-100 cursor-pointer"
                    title="Delete testimonial"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <TestimonialFormModal
          initial={editing}
          saving={saving}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSave}
        />
      )}

      <DeleteConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete Testimonial"
        description={
          pendingDelete
            ? `Are you sure you want to delete the testimonial from "${pendingDelete.name}"? This action cannot be undone.`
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
