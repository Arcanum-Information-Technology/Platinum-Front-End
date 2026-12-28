"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import type {
  AdminInquiry,
  InquiryStatus,
  InquiryType,
} from "@/lib/adminTypes";
import {
  deleteInquiryApi,
  fetchInquiries,
  updateInquiryStatusApi,
} from "@/lib/api";
import { INQUIRY_TABS } from "./inquiryHelpers";
import { InquiriesTable } from "./InquiriesTable";
import { InquiryDetailDrawer } from "./InquiryDetailDrawer";
import { DeleteConfirmModal } from "@/components/admin/DeleteConfirmModal";

interface InquiriesViewProps {
  fixedType?: InquiryType;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  deleteTitle?: string;
  deleteDescription?: string;
}

export function InquiriesView({
  fixedType,
  eyebrow = "Inquiries & Bookings",
  title = "Inquiries Inbox",
  subtitle = "Manage franchise applications, catering requests, and contact messages.",
  deleteTitle = "Delete Inquiry",
  deleteDescription = "Are you sure you want to delete this inquiry? This action cannot be undone.",
}: InquiriesViewProps) {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") as InquiryType | null;

  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | InquiryType>(
    fixedType ??
      (initialTab && ["franchise", "catering", "contact"].includes(initialTab)
        ? initialTab
        : "all")
  );
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<AdminInquiry | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (fixedType) {
      setActiveTab(fixedType);
    } else if (
      initialTab &&
      ["franchise", "catering", "contact"].includes(initialTab)
    ) {
      setActiveTab(initialTab);
    } else {
      setActiveTab("all");
    }
  }, [fixedType, initialTab]);

  useEffect(() => {
    fetchInquiries()
      .then(setInquiries)
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id: string, status: InquiryStatus) => {
    setInquiries((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status } : i))
    );
    if (selected?.id === id) {
      setSelected((prev) => (prev ? { ...prev, status } : null));
    }
    try {
      await updateInquiryStatusApi(id, status);
      window.dispatchEvent(new Event("admin-counts-updated"));
    } catch {
      // Keep UI state if request fails
    }
  };

  const handleDelete = async (id: string) => {
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    if (selected?.id === id) setSelected(null);
    try {
      await deleteInquiryApi(id);
      window.dispatchEvent(new Event("admin-counts-updated"));
    } catch {
      // Ignore if already deleted
    }
  };

  const counts = useMemo(() => {
    return {
      all: inquiries.length,
      franchise: inquiries.filter((i) => i.type === "franchise").length,
      catering: inquiries.filter((i) => i.type === "catering").length,
      contact: inquiries.filter((i) => i.type === "contact").length,
    };
  }, [inquiries]);

  const filtered = useMemo(() => {
    return inquiries.filter((inq) => {
      const targetType = fixedType ?? activeTab;
      const matchesTab = targetType === "all" || inq.type === targetType;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        inq.name.toLowerCase().includes(q) ||
        inq.subject.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.phone.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [inquiries, fixedType, activeTab, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
            {eyebrow}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            {title}
          </h1>
          <p className="mt-1 text-sm text-gray-600">{subtitle}</p>
        </div>

        {!fixedType && (
          <div className="flex flex-wrap gap-2">
            {INQUIRY_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.key
                    ? "bg-[#D4AF37] text-gray-950 shadow-xs font-bold"
                    : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {tab.label} ({counts[tab.key]})
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-2xs">
        <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm text-gray-900 sm:w-80 focus-within:border-[#C99A3D] focus-within:bg-white">
          <Search className="h-4 w-4 text-gray-500 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, or subject..."
            className="w-full bg-transparent outline-none placeholder:text-gray-500 text-sm"
          />
        </div>
      </div>

      <InquiriesTable
        inquiries={filtered}
        loading={loading}
        onStatusChange={handleStatusChange}
        onSelect={setSelected}
        onDelete={(id) => setPendingDeleteId(id)}
      />

      {selected && (
        <InquiryDetailDrawer
          inquiry={selected}
          onClose={() => setSelected(null)}
          onStatusChange={handleStatusChange}
          onDelete={(id) => setPendingDeleteId(id)}
        />
      )}

      <DeleteConfirmModal
        open={Boolean(pendingDeleteId)}
        title={deleteTitle}
        description={deleteDescription}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId) {
            handleDelete(pendingDeleteId);
            setPendingDeleteId(null);
          }
        }}
      />
    </div>
  );
}
